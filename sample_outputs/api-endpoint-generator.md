# API Endpoint Generator - FastAPI + SQLModel + SessionDep

## Skill Metadata
- **Skill Name**: API Endpoint Generator
- **Version**: 1.0.0
- **Category**: Backend Development
- **Tech Stack**: FastAPI, SQLModel, PostgreSQL, uv package manager
- **Complexity**: Intermediate to Advanced

## Description
Generate complete CRUD API endpoints for FastAPI applications using SQLModel ORM with proper dependency injection (SessionDep, CurrentUser), UUID primary keys, pagination, authentication, and authorization patterns specific to this codebase architecture.

## Prerequisites
- FastAPI application structure with `app/api/routes/` directory
- SQLModel models defined in `app/models.py`
- Database session dependency (`SessionDep`) configured in `app/api/deps.py`
- Authentication system with `CurrentUser` dependency
- uv package manager installed and configured

## Input Parameters
When using this skill, provide:
1. **Resource Name** (singular, e.g., "Product", "Order", "Task")
2. **Model Fields** (field names, types, and constraints)
3. **Ownership Model** (user-owned, public, admin-only, or custom)
4. **Special Requirements** (search, filtering, soft delete, etc.)

## Core Patterns

### 1. Model Structure Pattern
```python
# In app/models.py

import uuid
from datetime import datetime, timezone
from sqlmodel import Field, Relationship, SQLModel
from sqlalchemy import DateTime

def get_datetime_utc() -> datetime:
    return datetime.now(timezone.utc)

# Base Model (Shared properties)
class {Resource}Base(SQLModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=255)
    # Add other fields as needed

# Create Schema (Properties to receive on creation)
class {Resource}Create({Resource}Base):
    pass

# Update Schema (Properties to receive on update, all optional)
class {Resource}Update({Resource}Base):
    title: str | None = Field(default=None, min_length=1, max_length=255)  # type: ignore[assignment]
    # Make all fields optional for PATCH updates

# Database Model (table=True)
class {Resource}({Resource}Base, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    created_at: datetime | None = Field(
        default_factory=get_datetime_utc,
        sa_type=DateTime(timezone=True),  # type: ignore
    )
    owner_id: uuid.UUID = Field(
        foreign_key="user.id", nullable=False, ondelete="CASCADE"
    )
    owner: User | None = Relationship(back_populates="{resources}")

# Public Schema (Properties to return via API)
class {Resource}Public({Resource}Base):
    id: uuid.UUID
    owner_id: uuid.UUID
    created_at: datetime | None = None

# Collection Schema (For list endpoints)
class {Resource}sPublic(SQLModel):
    data: list[{Resource}Public]
    count: int
```

### 2. Router Setup Pattern
```python
# In app/api/routes/{resources}.py

import uuid
from typing import Any

from fastapi import APIRouter, HTTPException
from sqlmodel import col, func, select

from app.api.deps import CurrentUser, SessionDep
from app.models import (
    {Resource},
    {Resource}Create,
    {Resource}Public,
    {Resource}sPublic,
    {Resource}Update,
    Message,
)

router = APIRouter(prefix="/{resources}", tags=["{resources}"])
```

### 3. List Endpoint Pattern (GET /)
```python
@router.get("/", response_model={Resource}sPublic)
def read_{resources}(
    session: SessionDep, current_user: CurrentUser, skip: int = 0, limit: int = 100
) -> Any:
    """
    Retrieve {resources}.
    """
    
    if current_user.is_superuser:
        # Superusers see all records
        count_statement = select(func.count()).select_from({Resource})
        count = session.exec(count_statement).one()
        statement = (
            select({Resource})
            .order_by(col({Resource}.created_at).desc())
            .offset(skip)
            .limit(limit)
        )
        {resources} = session.exec(statement).all()
    else:
        # Regular users see only their own records
        count_statement = (
            select(func.count())
            .select_from({Resource})
            .where({Resource}.owner_id == current_user.id)
        )
        count = session.exec(count_statement).one()
        statement = (
            select({Resource})
            .where({Resource}.owner_id == current_user.id)
            .order_by(col({Resource}.created_at).desc())
            .offset(skip)
            .limit(limit)
        )
        {resources} = session.exec(statement).all()
    
    {resources}_public = [{Resource}Public.model_validate({resource}) for {resource} in {resources}]
    return {Resource}sPublic(data={resources}_public, count=count)
```

### 4. Get Single Endpoint Pattern (GET /{id})
```python
@router.get("/{id}", response_model={Resource}Public)
def read_{resource}(session: SessionDep, current_user: CurrentUser, id: uuid.UUID) -> Any:
    """
    Get {resource} by ID.
    """
    {resource} = session.get({Resource}, id)
    if not {resource}:
        raise HTTPException(status_code=404, detail="{Resource} not found")
    if not current_user.is_superuser and ({resource}.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return {resource}
```

### 5. Create Endpoint Pattern (POST /)
```python
@router.post("/", response_model={Resource}Public)
def create_{resource}(
    *, session: SessionDep, current_user: CurrentUser, {resource}_in: {Resource}Create
) -> Any:
    """
    Create new {resource}.
    """
    {resource} = {Resource}.model_validate({resource}_in, update={"owner_id": current_user.id})
    session.add({resource})
    session.commit()
    session.refresh({resource})
    return {resource}
```

### 6. Update Endpoint Pattern (PUT /{id})
```python
@router.put("/{id}", response_model={Resource}Public)
def update_{resource}(
    *,
    session: SessionDep,
    current_user: CurrentUser,
    id: uuid.UUID,
    {resource}_in: {Resource}Update,
) -> Any:
    """
    Update a {resource}.
    """
    {resource} = session.get({Resource}, id)
    if not {resource}:
        raise HTTPException(status_code=404, detail="{Resource} not found")
    if not current_user.is_superuser and ({resource}.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    update_dict = {resource}_in.model_dump(exclude_unset=True)
    {resource}.sqlmodel_update(update_dict)
    session.add({resource})
    session.commit()
    session.refresh({resource})
    return {resource}
```

### 7. Delete Endpoint Pattern (DELETE /{id})
```python
@router.delete("/{id}")
def delete_{resource}(
    session: SessionDep, current_user: CurrentUser, id: uuid.UUID
) -> Message:
    """
    Delete a {resource}.
    """
    {resource} = session.get({Resource}, id)
    if not {resource}:
        raise HTTPException(status_code=404, detail="{Resource} not found")
    if not current_user.is_superuser and ({resource}.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    session.delete({resource})
    session.commit()
    return Message(message="{Resource} deleted successfully")
```

## Advanced Patterns

### Admin-Only Endpoints
```python
from fastapi import Depends
from app.api.deps import get_current_active_superuser

@router.get(
    "/admin/all",
    dependencies=[Depends(get_current_active_superuser)],
    response_model={Resource}sPublic,
)
def read_all_{resources}_admin(session: SessionDep, skip: int = 0, limit: int = 100) -> Any:
    """
    Retrieve all {resources} (admin only).
    """
    count_statement = select(func.count()).select_from({Resource})
    count = session.exec(count_statement).one()
    
    statement = (
        select({Resource})
        .order_by(col({Resource}.created_at).desc())
        .offset(skip)
        .limit(limit)
    )
    {resources} = session.exec(statement).all()
    
    {resources}_public = [{Resource}Public.model_validate({resource}) for {resource} in {resources}]
    return {Resource}sPublic(data={resources}_public, count=count)
```

### Search/Filter Pattern
```python
@router.get("/search", response_model={Resource}sPublic)
def search_{resources}(
    session: SessionDep,
    current_user: CurrentUser,
    q: str | None = None,
    skip: int = 0,
    limit: int = 100,
) -> Any:
    """
    Search {resources} by title or description.
    """
    base_query = select({Resource})
    
    if not current_user.is_superuser:
        base_query = base_query.where({Resource}.owner_id == current_user.id)
    
    if q:
        base_query = base_query.where(
            col({Resource}.title).contains(q) | col({Resource}.description).contains(q)
        )
    
    count_statement = select(func.count()).select_from(base_query.subquery())
    count = session.exec(count_statement).one()
    
    statement = base_query.order_by(col({Resource}.created_at).desc()).offset(skip).limit(limit)
    {resources} = session.exec(statement).all()
    
    {resources}_public = [{Resource}Public.model_validate({resource}) for {resource} in {resources}]
    return {Resource}sPublic(data={resources}_public, count=count)
```

### Relationship Loading Pattern
```python
# For models with relationships
from sqlmodel import selectinload

@router.get("/{id}/with-relations", response_model={Resource}PublicWithRelations)
def read_{resource}_with_relations(
    session: SessionDep, current_user: CurrentUser, id: uuid.UUID
) -> Any:
    """
    Get {resource} by ID with related data.
    """
    statement = (
        select({Resource})
        .where({Resource}.id == id)
        .options(selectinload({Resource}.related_field))
    )
    {resource} = session.exec(statement).first()
    
    if not {resource}:
        raise HTTPException(status_code=404, detail="{Resource} not found")
    if not current_user.is_superuser and ({resource}.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")
    return {resource}
```

## Router Registration

### In app/api/main.py
```python
from fastapi import APIRouter
from app.api.routes import items, login, private, users, {resources}

api_router = APIRouter()
api_router.include_router(login.router)
api_router.include_router(users.router)
api_router.include_router(items.router)
api_router.include_router({resources}.router)  # Add new router
api_router.include_router(private.router)
```

## Database Migration

### Create Migration with Alembic
```bash
# Navigate to backend directory
cd backend

# Generate migration
uv run alembic revision --autogenerate -m "add_{resource}_table"

# Review the generated migration in backend/app/alembic/versions/

# Apply migration
uv run alembic upgrade head
```

## Testing Pattern

### In backend/tests/api/routes/test_{resources}.py
```python
import uuid
from fastapi.testclient import TestClient
from sqlmodel import Session

from app.core.config import settings
from tests.utils.{resource} import create_random_{resource}


def test_create_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    data = {"title": "Test {Resource}", "description": "Test description"}
    response = client.post(
        f"{settings.API_V1_STR}/{resources}/",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["title"] == data["title"]
    assert content["description"] == data["description"]
    assert "id" in content
    assert "owner_id" in content


def test_read_{resources}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    {resource} = create_random_{resource}(db)
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["count"] >= 1


def test_read_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    {resource} = create_random_{resource}(db)
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["id"] == str({resource}.id)


def test_update_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    {resource} = create_random_{resource}(db)
    data = {"title": "Updated title"}
    response = client.put(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["title"] == data["title"]


def test_delete_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    {resource} = create_random_{resource}(db)
    response = client.delete(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["message"] == "{Resource} deleted successfully"
```

## Package Management with uv

### Install Dependencies
```bash
# Add new dependencies
uv add package-name

# Install all dependencies
uv sync

# Run commands with uv
uv run python -m app.main
uv run alembic upgrade head
uv run pytest
```

## Common Customizations

### 1. Public Resources (No Authentication)
Remove `current_user: CurrentUser` dependency and ownership checks.

### 2. Soft Delete
Add `is_deleted: bool = False` field and filter queries:
```python
.where({Resource}.is_deleted == False)
```

### 3. Timestamps
Already included via `created_at`. Add `updated_at` if needed:
```python
updated_at: datetime | None = Field(
    default_factory=get_datetime_utc,
    sa_type=DateTime(timezone=True),
    sa_column_kwargs={"onupdate": get_datetime_utc}
)
```

### 4. Enum Fields
```python
from enum import Enum

class {Resource}Status(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"

# In model
status: {Resource}Status = Field(default={Resource}Status.DRAFT)
```

### 5. Many-to-Many Relationships
```python
# Link table
class {Resource}Tag(SQLModel, table=True):
    {resource}_id: uuid.UUID = Field(foreign_key="{resource}.id", primary_key=True)
    tag_id: uuid.UUID = Field(foreign_key="tag.id", primary_key=True)

# In main model
tags: list["Tag"] = Relationship(link_model={Resource}Tag)
```

## Checklist for New Endpoint

- [ ] Define models in `app/models.py` (Base, Create, Update, DB, Public, Collection)
- [ ] Create router file in `app/api/routes/{resources}.py`
- [ ] Implement CRUD endpoints (GET list, GET single, POST, PUT, DELETE)
- [ ] Add authorization checks (owner or superuser)
- [ ] Register router in `app/api/main.py`
- [ ] Create database migration with `uv run alembic revision --autogenerate`
- [ ] Apply migration with `uv run alembic upgrade head`
- [ ] Create test utilities in `backend/tests/utils/{resource}.py`
- [ ] Write tests in `backend/tests/api/routes/test_{resources}.py`
- [ ] Run tests with `uv run pytest`
- [ ] Update User model if adding relationship (e.g., `{resources}: list["{Resource}"]`)

## Best Practices

1. **Always use UUID for primary keys** - Already configured with `uuid.uuid4`
2. **Use SessionDep for database sessions** - Proper dependency injection
3. **Use CurrentUser for authentication** - Consistent auth pattern
4. **Validate ownership** - Check `owner_id` or `is_superuser`
5. **Use proper HTTP status codes** - 404 for not found, 403 for forbidden
6. **Include pagination** - `skip` and `limit` parameters
7. **Order by created_at desc** - Most recent first
8. **Use model_validate** - For Pydantic v2 compatibility
9. **Use exclude_unset=True** - For PATCH updates
10. **Add proper docstrings** - For OpenAPI documentation
11. **Use uv for package management** - Faster and more reliable
12. **Run migrations with uv** - `uv run alembic upgrade head`

## Error Handling

Standard error responses:
- **404**: Resource not found
- **403**: Not enough permissions (ownership check failed)
- **400**: Bad request (validation error)
- **401**: Unauthorized (no valid token)
- **409**: Conflict (duplicate resource)

## Performance Tips

1. Use `selectinload()` for eager loading relationships
2. Add database indexes on frequently queried fields
3. Use `limit` to prevent large result sets
4. Consider caching for read-heavy endpoints
5. Use `col()` for column references in queries

## Security Considerations

1. Always validate ownership before modifications
2. Use `is_superuser` for admin-only operations
3. Sanitize user input (SQLModel handles this)
4. Use CASCADE delete carefully
5. Implement rate limiting for public endpoints
6. Log sensitive operations

## Example: Complete Product Endpoint

See the Items endpoint (`app/api/routes/items.py`) as a reference implementation that follows all these patterns.

---

**Version**: 1.0.0  
**Last Updated**: 2026-05-15  
**Codebase**: FastAPI + SQLModel + PostgreSQL + uv  
**Author**: Bob (AI Assistant)