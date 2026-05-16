# Test Suite Generator - FastAPI + Playwright Full-Stack Testing

## Skill Metadata
- **Skill Name**: Test Suite Generator
- **Version**: 1.0.0
- **Category**: Testing & Quality Assurance
- **Tech Stack**: pytest, FastAPI TestClient, Playwright, SQLModel, TypeScript
- **Complexity**: Intermediate to Advanced

## Description
Generate comprehensive test suites for full-stack FastAPI applications, including backend API tests (pytest), frontend E2E tests (Playwright), test utilities, fixtures, and test data factories. Covers CRUD operations, authentication, authorization, validation, and edge cases.

## Prerequisites
- FastAPI backend with pytest configured
- React/TypeScript frontend with Playwright configured
- SQLModel models and API endpoints
- Authentication system with token-based auth
- Test database setup with fixtures

## Input Parameters
When using this skill, provide:
1. **Resource Name** (singular, e.g., "Product", "Order", "Task")
2. **Model Fields** (for test data generation)
3. **Endpoint Paths** (API routes to test)
4. **Authorization Requirements** (public, user-owned, admin-only)
5. **Frontend Routes** (pages to test with Playwright)

## Core Patterns

### 1. Backend Test Structure

#### Test File Organization
```
backend/tests/
├── __init__.py
├── conftest.py                    # Shared fixtures
├── api/
│   ├── __init__.py
│   └── routes/
│       ├── __init__.py
│       ├── test_{resources}.py    # API endpoint tests
│       ├── test_login.py
│       └── test_users.py
├── crud/
│   ├── __init__.py
│   └── test_{resource}.py         # CRUD operation tests
├── scripts/
│   ├── __init__.py
│   └── test_backend_pre_start.py
└── utils/
    ├── __init__.py
    ├── {resource}.py              # Test data factories
    ├── user.py
    └── utils.py
```

### 2. Backend Test Fixtures (conftest.py)

```python
from collections.abc import Generator

import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, delete

from app.core.config import settings
from app.core.db import engine, init_db
from app.main import app
from app.models import Item, User, {Resource}
from tests.utils.user import authentication_token_from_email
from tests.utils.utils import get_superuser_token_headers


@pytest.fixture(scope="session", autouse=True)
def db() -> Generator[Session, None, None]:
    """
    Database session fixture with automatic cleanup.
    """
    with Session(engine) as session:
        init_db(session)
        yield session
        # Cleanup after all tests
        statement = delete({Resource})
        session.execute(statement)
        statement = delete(Item)
        session.execute(statement)
        statement = delete(User)
        session.execute(statement)
        session.commit()


@pytest.fixture(scope="module")
def client() -> Generator[TestClient, None, None]:
    """
    FastAPI test client fixture.
    """
    with TestClient(app) as c:
        yield c


@pytest.fixture(scope="module")
def superuser_token_headers(client: TestClient) -> dict[str, str]:
    """
    Authentication headers for superuser.
    """
    return get_superuser_token_headers(client)


@pytest.fixture(scope="module")
def normal_user_token_headers(client: TestClient, db: Session) -> dict[str, str]:
    """
    Authentication headers for normal user.
    """
    return authentication_token_from_email(
        client=client, email=settings.EMAIL_TEST_USER, db=db
    )
```

### 3. Test Data Factory Pattern

#### In tests/utils/{resource}.py
```python
import uuid
from sqlmodel import Session

from app.models import {Resource}, User
from tests.utils.user import create_random_user
from tests.utils.utils import random_lower_string


def create_random_{resource}(db: Session, *, owner_id: uuid.UUID | None = None) -> {Resource}:
    """
    Create a random {resource} for testing.
    
    Args:
        db: Database session
        owner_id: Optional owner UUID, creates random user if not provided
    
    Returns:
        Created {resource} instance
    """
    if owner_id is None:
        user = create_random_user(db)
        owner_id = user.id
    
    title = random_lower_string()
    description = random_lower_string()
    
    {resource} = {Resource}(
        title=title,
        description=description,
        owner_id=owner_id,
    )
    db.add({resource})
    db.commit()
    db.refresh({resource})
    return {resource}


def create_{resource}_with_data(
    db: Session,
    *,
    title: str,
    description: str | None = None,
    owner_id: uuid.UUID,
) -> {Resource}:
    """
    Create a {resource} with specific data for testing.
    """
    {resource} = {Resource}(
        title=title,
        description=description,
        owner_id=owner_id,
    )
    db.add({resource})
    db.commit()
    db.refresh({resource})
    return {resource}
```

### 4. Backend API Test Pattern

#### In tests/api/routes/test_{resources}.py
```python
import uuid

from fastapi.testclient import TestClient
from sqlmodel import Session

from app.core.config import settings
from tests.utils.{resource} import create_random_{resource}


def test_create_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    """
    Test creating a new {resource}.
    """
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


def test_create_{resource}_missing_title(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    """
    Test creating {resource} without required title field.
    """
    data = {"description": "Test description"}
    response = client.post(
        f"{settings.API_V1_STR}/{resources}/",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 422  # Validation error


def test_read_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test reading a single {resource} by ID.
    """
    {resource} = create_random_{resource}(db)
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["title"] == {resource}.title
    assert content["description"] == {resource}.description
    assert content["id"] == str({resource}.id)
    assert content["owner_id"] == str({resource}.owner_id)


def test_read_{resource}_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    """
    Test reading non-existent {resource} returns 404.
    """
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/{uuid.uuid4()}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "{Resource} not found"


def test_read_{resource}_not_enough_permissions(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test that users cannot read other users' {resources}.
    """
    {resource} = create_random_{resource}(db)
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"


def test_read_{resources}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test listing {resources} with pagination.
    """
    create_random_{resource}(db)
    create_random_{resource}(db)
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert len(content["data"]) >= 2
    assert "count" in content


def test_read_{resources}_with_pagination(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test {resources} list pagination parameters.
    """
    # Create multiple items
    for _ in range(5):
        create_random_{resource}(db)
    
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/?skip=0&limit=2",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert len(content["data"]) == 2


def test_update_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test updating a {resource}.
    """
    {resource} = create_random_{resource}(db)
    data = {"title": "Updated title", "description": "Updated description"}
    response = client.put(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["title"] == data["title"]
    assert content["description"] == data["description"]
    assert content["id"] == str({resource}.id)
    assert content["owner_id"] == str({resource}.owner_id)


def test_update_{resource}_partial(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test partial update (PATCH-like behavior with PUT).
    """
    {resource} = create_random_{resource}(db)
    original_description = {resource}.description
    data = {"title": "Updated title only"}
    response = client.put(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["title"] == data["title"]
    assert content["description"] == original_description


def test_update_{resource}_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    """
    Test updating non-existent {resource} returns 404.
    """
    data = {"title": "Updated title", "description": "Updated description"}
    response = client.put(
        f"{settings.API_V1_STR}/{resources}/{uuid.uuid4()}",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "{Resource} not found"


def test_update_{resource}_not_enough_permissions(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test that users cannot update other users' {resources}.
    """
    {resource} = create_random_{resource}(db)
    data = {"title": "Updated title", "description": "Updated description"}
    response = client.put(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=normal_user_token_headers,
        json=data,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"


def test_delete_{resource}(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test deleting a {resource}.
    """
    {resource} = create_random_{resource}(db)
    response = client.delete(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["message"] == "{Resource} deleted successfully"
    
    # Verify deletion
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 404


def test_delete_{resource}_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    """
    Test deleting non-existent {resource} returns 404.
    """
    response = client.delete(
        f"{settings.API_V1_STR}/{resources}/{uuid.uuid4()}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "{Resource} not found"


def test_delete_{resource}_not_enough_permissions(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test that users cannot delete other users' {resources}.
    """
    {resource} = create_random_{resource}(db)
    response = client.delete(
        f"{settings.API_V1_STR}/{resources}/{{{resource}.id}}",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"
```

### 5. Frontend E2E Test Structure

#### Test File Organization
```
frontend/tests/
├── auth.setup.ts              # Authentication setup
├── config.ts                  # Test configuration
├── {resources}.spec.ts        # E2E tests for resource
├── login.spec.ts
├── sign-up.spec.ts
└── utils/
    ├── mailcatcher.ts         # Email testing utilities
    ├── privateApi.ts          # Backend API helpers
    ├── random.ts              # Random data generators
    └── user.ts                # User utilities
```

### 6. Frontend E2E Test Pattern (Playwright)

#### In frontend/tests/{resources}.spec.ts
```typescript
import { expect, test } from "@playwright/test"
import { createUser } from "./utils/privateApi"
import {
  randomEmail,
  random{Resource}Description,
  random{Resource}Title,
  randomPassword,
} from "./utils/random"
import { logInUser } from "./utils/user"

test("{Resources} page is accessible and shows correct title", async ({ page }) => {
  await page.goto("/{resources}")
  await expect(page.getByRole("heading", { name: "{Resources}" })).toBeVisible()
  await expect(page.getByText("Create and manage your {resources}")).toBeVisible()
})

test("Add {Resource} button is visible", async ({ page }) => {
  await page.goto("/{resources}")
  await expect(page.getByRole("button", { name: "Add {Resource}" })).toBeVisible()
})

test.describe("{Resources} management", () => {
  test.use({ storageState: { cookies: [], origins: [] } })
  let email: string
  const password = randomPassword()

  test.beforeAll(async () => {
    email = randomEmail()
    await createUser({ email, password })
  })

  test.beforeEach(async ({ page }) => {
    await logInUser(page, email, password)
    await page.goto("/{resources}")
  })

  test("Create a new {resource} successfully", async ({ page }) => {
    const title = random{Resource}Title()
    const description = random{Resource}Description()

    await page.getByRole("button", { name: "Add {Resource}" }).click()
    await page.getByLabel("Title").fill(title)
    await page.getByLabel("Description").fill(description)
    await page.getByRole("button", { name: "Save" }).click()

    await expect(page.getByText("{Resource} created successfully")).toBeVisible()
    await expect(page.getByText(title)).toBeVisible()
  })

  test("Create {resource} with only required fields", async ({ page }) => {
    const title = random{Resource}Title()

    await page.getByRole("button", { name: "Add {Resource}" }).click()
    await page.getByLabel("Title").fill(title)
    await page.getByRole("button", { name: "Save" }).click()

    await expect(page.getByText("{Resource} created successfully")).toBeVisible()
    await expect(page.getByText(title)).toBeVisible()
  })

  test("Cancel {resource} creation", async ({ page }) => {
    await page.getByRole("button", { name: "Add {Resource}" }).click()
    await page.getByLabel("Title").fill("Test {Resource}")
    await page.getByRole("button", { name: "Cancel" }).click()

    await expect(page.getByRole("dialog")).not.toBeVisible()
  })

  test("Title is required", async ({ page }) => {
    await page.getByRole("button", { name: "Add {Resource}" }).click()
    await page.getByLabel("Title").fill("")
    await page.getByLabel("Title").blur()

    await expect(page.getByText("Title is required")).toBeVisible()
  })

  test("Title has minimum length validation", async ({ page }) => {
    await page.getByRole("button", { name: "Add {Resource}" }).click()
    await page.getByLabel("Title").fill("a")
    await page.getByLabel("Title").blur()

    await expect(page.getByText(/minimum.*characters/i)).toBeVisible()
  })

  test.describe("Edit and Delete", () => {
    let {resource}Title: string

    test.beforeEach(async ({ page }) => {
      {resource}Title = random{Resource}Title()

      await page.getByRole("button", { name: "Add {Resource}" }).click()
      await page.getByLabel("Title").fill({resource}Title)
      await page.getByRole("button", { name: "Save" }).click()
      await expect(page.getByText("{Resource} created successfully")).toBeVisible()
      await expect(page.getByRole("dialog")).not.toBeVisible()
    })

    test("Edit a {resource} successfully", async ({ page }) => {
      const {resource}Row = page.getByRole("row").filter({ hasText: {resource}Title })
      await {resource}Row.getByRole("button").last().click()
      await page.getByRole("menuitem", { name: "Edit {Resource}" }).click()

      const updatedTitle = random{Resource}Title()
      await page.getByLabel("Title").fill(updatedTitle)
      await page.getByRole("button", { name: "Save" }).click()

      await expect(page.getByText("{Resource} updated successfully")).toBeVisible()
      await expect(page.getByText(updatedTitle)).toBeVisible()
    })

    test("Cancel {resource} edit", async ({ page }) => {
      const {resource}Row = page.getByRole("row").filter({ hasText: {resource}Title })
      await {resource}Row.getByRole("button").last().click()
      await page.getByRole("menuitem", { name: "Edit {Resource}" }).click()

      await page.getByLabel("Title").fill("Changed Title")
      await page.getByRole("button", { name: "Cancel" }).click()

      await expect(page.getByRole("dialog")).not.toBeVisible()
      await expect(page.getByText({resource}Title)).toBeVisible()
    })

    test("Delete a {resource} successfully", async ({ page }) => {
      const {resource}Row = page.getByRole("row").filter({ hasText: {resource}Title })
      await {resource}Row.getByRole("button").last().click()
      await page.getByRole("menuitem", { name: "Delete {Resource}" }).click()

      await page.getByRole("button", { name: "Delete" }).click()

      await expect(
        page.getByText("The {resource} was deleted successfully"),
      ).toBeVisible()
      await expect(page.getByText({resource}Title)).not.toBeVisible()
    })

    test("Cancel {resource} deletion", async ({ page }) => {
      const {resource}Row = page.getByRole("row").filter({ hasText: {resource}Title })
      await {resource}Row.getByRole("button").last().click()
      await page.getByRole("menuitem", { name: "Delete {Resource}" }).click()

      await page.getByRole("button", { name: "Cancel" }).click()

      await expect(page.getByRole("dialog")).not.toBeVisible()
      await expect(page.getByText({resource}Title)).toBeVisible()
    })
  })
})

test.describe("{Resources} empty state", () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test("Shows empty state message when no {resources} exist", async ({ page }) => {
    const email = randomEmail()
    const password = randomPassword()
    await createUser({ email, password })
    await logInUser(page, email, password)

    await page.goto("/{resources}")

    await expect(page.getByText("You don't have any {resources} yet")).toBeVisible()
    await expect(page.getByText("Add a new {resource} to get started")).toBeVisible()
  })
})

test.describe("{Resources} search and filter", () => {
  test.use({ storageState: { cookies: [], origins: [] } })
  let email: string
  const password = randomPassword()

  test.beforeAll(async () => {
    email = randomEmail()
    await createUser({ email, password })
  })

  test.beforeEach(async ({ page }) => {
    await logInUser(page, email, password)
    await page.goto("/{resources}")
  })

  test("Search {resources} by title", async ({ page }) => {
    const searchTerm = "Unique{Resource}Title"
    
    // Create a {resource} with unique title
    await page.getByRole("button", { name: "Add {Resource}" }).click()
    await page.getByLabel("Title").fill(searchTerm)
    await page.getByRole("button", { name: "Save" }).click()
    await expect(page.getByText("{Resource} created successfully")).toBeVisible()

    // Search for it
    await page.getByPlaceholder("Search {resources}...").fill(searchTerm)
    await expect(page.getByText(searchTerm)).toBeVisible()
  })
})

test.describe("{Resources} pagination", () => {
  test.use({ storageState: { cookies: [], origins: [] } })
  let email: string
  const password = randomPassword()

  test.beforeAll(async () => {
    email = randomEmail()
    await createUser({ email, password })
  })

  test.beforeEach(async ({ page }) => {
    await logInUser(page, email, password)
    await page.goto("/{resources}")
  })

  test("Navigate through pages", async ({ page }) => {
    // Create multiple {resources} to test pagination
    for (let i = 0; i < 15; i++) {
      await page.getByRole("button", { name: "Add {Resource}" }).click()
      await page.getByLabel("Title").fill(`{Resource} ${i}`)
      await page.getByRole("button", { name: "Save" }).click()
      await expect(page.getByText("{Resource} created successfully")).toBeVisible()
    }

    // Test pagination
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible()
    await page.getByRole("button", { name: "Next" }).click()
    await expect(page.getByText("Page 2")).toBeVisible()
  })
})
```

### 7. Random Data Generators

#### In frontend/tests/utils/random.ts
```typescript
export function random{Resource}Title(): string {
  return `{Resource} ${Math.random().toString(36).substring(7)}`
}

export function random{Resource}Description(): string {
  return `Description for {resource} ${Math.random().toString(36).substring(7)}`
}

export function randomEmail(): string {
  return `test-${Math.random().toString(36).substring(7)}@example.com`
}

export function randomPassword(): string {
  return `Pass${Math.random().toString(36).substring(7)}!123`
}
```

## Running Tests

### Backend Tests
```bash
# Navigate to backend directory
cd backend

# Run all tests
uv run pytest

# Run specific test file
uv run pytest tests/api/routes/test_{resources}.py

# Run with coverage
uv run pytest --cov=app --cov-report=html

# Run specific test
uv run pytest tests/api/routes/test_{resources}.py::test_create_{resource}

# Run with verbose output
uv run pytest -v

# Run tests matching pattern
uv run pytest -k "test_create"
```

### Frontend Tests
```bash
# Navigate to frontend directory
cd frontend

# Run all tests
npm run test:e2e

# Run specific test file
npx playwright test {resources}.spec.ts

# Run in headed mode (see browser)
npx playwright test --headed

# Run in debug mode
npx playwright test --debug

# Run specific test
npx playwright test {resources}.spec.ts -g "Create a new {resource}"

# Generate test report
npx playwright show-report
```

## Test Coverage Checklist

### Backend API Tests
- [ ] Create endpoint - success case
- [ ] Create endpoint - validation errors
- [ ] Create endpoint - missing required fields
- [ ] Read single - success case
- [ ] Read single - not found (404)
- [ ] Read single - unauthorized (403)
- [ ] List all - success with pagination
- [ ] List all - empty result
- [ ] List all - filtering/search
- [ ] Update - success case
- [ ] Update - partial update
- [ ] Update - not found (404)
- [ ] Update - unauthorized (403)
- [ ] Delete - success case
- [ ] Delete - not found (404)
- [ ] Delete - unauthorized (403)
- [ ] Authorization - superuser access
- [ ] Authorization - normal user access
- [ ] Pagination - skip and limit parameters

### Frontend E2E Tests
- [ ] Page accessibility and navigation
- [ ] Create form - success case
- [ ] Create form - validation errors
- [ ] Create form - cancel action
- [ ] Edit form - success case
- [ ] Edit form - cancel action
- [ ] Delete - success case
- [ ] Delete - cancel action
- [ ] Empty state display
- [ ] Search functionality
- [ ] Filter functionality
- [ ] Pagination navigation
- [ ] Loading states
- [ ] Error messages display
- [ ] Success messages display

## Advanced Testing Patterns

### 1. Parameterized Tests
```python
import pytest

@pytest.mark.parametrize(
    "title,description,expected_status",
    [
        ("Valid Title", "Valid Description", 200),
        ("", "Valid Description", 422),  # Empty title
        ("A" * 256, "Valid Description", 422),  # Title too long
    ],
)
def test_create_{resource}_validation(
    client: TestClient,
    superuser_token_headers: dict[str, str],
    title: str,
    description: str,
    expected_status: int,
) -> None:
    data = {"title": title, "description": description}
    response = client.post(
        f"{settings.API_V1_STR}/{resources}/",
        headers=superuser_token_headers,
        json=data,
    )
    assert response.status_code == expected_status
```

### 2. Database Transaction Tests
```python
def test_{resource}_cascade_delete(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test that deleting a user cascades to their {resources}.
    """
    user = create_random_user(db)
    {resource} = create_random_{resource}(db, owner_id=user.id)
    
    # Delete user
    db.delete(user)
    db.commit()
    
    # Verify {resource} is also deleted
    deleted_{resource} = db.get({Resource}, {resource}.id)
    assert deleted_{resource} is None
```

### 3. Concurrent Request Tests
```python
import asyncio
from concurrent.futures import ThreadPoolExecutor

def test_concurrent_{resource}_creation(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    """
    Test creating multiple {resources} concurrently.
    """
    def create_{resource}(index: int):
        data = {"title": f"{Resource} {index}"}
        return client.post(
            f"{settings.API_V1_STR}/{resources}/",
            headers=superuser_token_headers,
            json=data,
        )
    
    with ThreadPoolExecutor(max_workers=5) as executor:
        responses = list(executor.map(create_{resource}, range(10)))
    
    assert all(r.status_code == 200 for r in responses)
```

### 4. Visual Regression Tests (Playwright)
```typescript
test("Visual regression - {resources} page", async ({ page }) => {
  await page.goto("/{resources}")
  await expect(page).toHaveScreenshot("{resources}-page.png")
})
```

### 5. Performance Tests
```python
import time

def test_{resource}_list_performance(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """
    Test that listing {resources} completes within acceptable time.
    """
    # Create many {resources}
    for _ in range(100):
        create_random_{resource}(db)
    
    start_time = time.time()
    response = client.get(
        f"{settings.API_V1_STR}/{resources}/",
        headers=superuser_token_headers,
    )
    elapsed_time = time.time() - start_time
    
    assert response.status_code == 200
    assert elapsed_time < 1.0  # Should complete in less than 1 second
```

## Best Practices

1. **Test Isolation**: Each test should be independent and not rely on other tests
2. **Clear Test Names**: Use descriptive names that explain what is being tested
3. **Arrange-Act-Assert**: Structure tests with clear setup, execution, and verification
4. **Test Data Factories**: Use factories for consistent test data generation
5. **Cleanup**: Always clean up test data after tests complete
6. **Mock External Services**: Don't rely on external APIs in tests
7. **Test Edge Cases**: Include boundary conditions and error scenarios
8. **Fast Tests**: Keep tests fast by minimizing database operations
9. **Readable Assertions**: Use clear assertion messages
10. **CI/CD Integration**: Ensure tests run in continuous integration

## Debugging Tests

### Backend
```bash
# Run with print statements visible
uv run pytest -s

# Run with debugger
uv run pytest --pdb

# Stop on first failure
uv run pytest -x

# Show local variables on failure
uv run pytest -l
```

### Frontend
```bash
# Run with browser visible
npx playwright test --headed --debug

# Pause test execution
await page.pause()

# Take screenshot on failure (automatic)
# Screenshots saved to test-results/

# Record video
npx playwright test --video=on
```

## Common Issues and Solutions

### Issue: Tests fail due to database state
**Solution**: Ensure proper cleanup in fixtures and use transactions

### Issue: Flaky E2E tests
**Solution**: Add proper waits, use `waitForSelector`, avoid hardcoded delays

### Issue: Slow test execution
**Solution**: Use test parallelization, optimize database queries, mock external services

### Issue: Authentication failures
**Solution**: Verify token generation, check token expiration, ensure proper headers

---

**Version**: 1.0.0  
**Last Updated**: 2026-05-15  
**Codebase**: FastAPI + SQLModel + Playwright + pytest  
**Author**: Bob (AI Assistant)