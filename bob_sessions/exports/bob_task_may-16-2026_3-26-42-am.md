**User:**

<task>
Generate the API Endpoint Generator skill as a proper Bob Skill file. Make it specific to this codebase FastAPI with SQLModel, SessionDep, uv package manager. Save it as a .md file.
</task>
<environment_details>
# VSCode Visible Files
skillforge\bob_sessions\exports\bob_task_may-16-2026_2-42-49-am.md

# VSCode Open Tabs
skillforge/bob_sessions/exports/bob_task_may-16-2026_2-42-49-am.md

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T21:55:07.377Z
User time zone: Asia/Calcutta, UTC+5:30

# Current Cost
$0.00

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>


# Current Workspace Directory (c:/Users/user/Desktop/ibm-hackathon) Files
full-stack-fastapi-template/
full-stack-fastapi-template/.env
full-stack-fastapi-template/.gitattributes
full-stack-fastapi-template/.gitignore
full-stack-fastapi-template/.pre-commit-config.yaml
full-stack-fastapi-template/AGENTS.md
full-stack-fastapi-template/bun.lock
full-stack-fastapi-template/compose.override.yml
full-stack-fastapi-template/compose.traefik.yml
full-stack-fastapi-template/compose.yml
full-stack-fastapi-template/CONTRIBUTING.md
full-stack-fastapi-template/copier.yml
full-stack-fastapi-template/deployment.md
full-stack-fastapi-template/development.md
full-stack-fastapi-template/LICENSE
full-stack-fastapi-template/package.json
full-stack-fastapi-template/pyproject.toml
full-stack-fastapi-template/README.md
full-stack-fastapi-template/release-notes.md
full-stack-fastapi-template/SECURITY.md
full-stack-fastapi-template/uv.lock
full-stack-fastapi-template/backend/.dockerignore
full-stack-fastapi-template/backend/.gitignore
full-stack-fastapi-template/backend/alembic.ini
full-stack-fastapi-template/backend/Dockerfile
full-stack-fastapi-template/backend/pyproject.toml
full-stack-fastapi-template/backend/README.md
full-stack-fastapi-template/backend/app/__init__.py
full-stack-fastapi-template/backend/app/backend_pre_start.py
full-stack-fastapi-template/backend/app/crud.py
full-stack-fastapi-template/backend/app/initial_data.py
full-stack-fastapi-template/backend/app/main.py
full-stack-fastapi-template/backend/app/models.py
full-stack-fastapi-template/backend/app/tests_pre_start.py
full-stack-fastapi-template/backend/app/utils.py
full-stack-fastapi-template/backend/app/alembic/env.py
full-stack-fastapi-template/backend/app/alembic/README
full-stack-fastapi-template/backend/app/alembic/script.py.mako
full-stack-fastapi-template/backend/app/alembic/versions/.keep
full-stack-fastapi-template/backend/app/alembic/versions/1a31ce608336_add_cascade_delete_relationships.py
full-stack-fastapi-template/backend/app/alembic/versions/9c0a54914c78_add_max_length_for_string_varchar_.py
full-stack-fastapi-template/backend/app/alembic/versions/d98dd8ec85a3_edit_replace_id_integers_in_all_models_.py
full-stack-fastapi-template/backend/app/alembic/versions/e2412789c190_initialize_models.py
full-stack-fastapi-template/backend/app/alembic/versions/fe56fa70289e_add_created_at_to_user_and_item.py
full-stack-fastapi-template/backend/app/api/__init__.py
full-stack-fastapi-template/backend/app/api/deps.py
full-stack-fastapi-template/backend/app/api/main.py
full-stack-fastapi-template/backend/app/api/routes/__init__.py
full-stack-fastapi-template/backend/app/api/routes/items.py
full-stack-fastapi-template/backend/app/api/routes/login.py
full-stack-fastapi-template/backend/app/api/routes/private.py
full-stack-fastapi-template/backend/app/api/routes/users.py
full-stack-fastapi-template/backend/app/api/routes/utils.py
full-stack-fastapi-template/backend/app/core/__init__.py
full-stack-fastapi-template/backend/app/core/config.py
full-stack-fastapi-template/backend/app/core/db.py
full-stack-fastapi-template/backend/app/core/security.py
full-stack-fastapi-template/backend/app/email-templates/build/new_account.html
full-stack-fastapi-template/backend/app/email-templates/build/reset_password.html
full-stack-fastapi-template/backend/app/email-templates/build/test_email.html
full-stack-fastapi-template/backend/app/email-templates/src/new_account.mjml
full-stack-fastapi-template/backend/app/email-templates/src/reset_password.mjml
full-stack-fastapi-template/backend/app/email-templates/src/test_email.mjml
full-stack-fastapi-template/backend/scripts/format.sh
full-stack-fastapi-template/backend/scripts/lint.sh
full-stack-fastapi-template/backend/scripts/prestart.sh
full-stack-fastapi-template/backend/scripts/test.sh
full-stack-fastapi-template/backend/scripts/tests-start.sh
full-stack-fastapi-template/backend/tests/__init__.py
full-stack-fastapi-template/backend/tests/conftest.py
full-stack-fastapi-template/backend/tests/api/__init__.py
full-stack-fastapi-template/backend/tests/api/routes/__init__.py
full-stack-fastapi-template/backend/tests/api/routes/test_items.py
full-stack-fastapi-template/backend/tests/api/routes/test_login.py
full-stack-fastapi-template/backend/tests/api/routes/test_private.py
full-stack-fastapi-template/backend/tests/api/routes/test_users.py
full-stack-fastapi-template/backend/tests/crud/__init__.py
full-stack-fastapi-template/backend/tests/crud/test_user.py
full-stack-fastapi-template/backend/tests/scripts/__init__.py
full-stack-fastapi-template/backend/tests/scripts/test_backend_pre_start.py
full-stack-fastapi-template/backend/tests/scripts/test_test_pre_start.py
full-stack-fastapi-template/backend/tests/utils/__init__.py
full-stack-fastapi-template/backend/tests/utils/item.py
full-stack-fastapi-template/backend/tests/utils/user.py
full-stack-fastapi-template/backend/tests/utils/utils.py
full-stack-fastapi-template/frontend/.dockerignore
full-stack-fastapi-template/frontend/.env
full-stack-fastapi-template/frontend/.gitignore
full-stack-fastapi-template/frontend/biome.json
full-stack-fastapi-template/frontend/components.json
full-stack-fastapi-template/frontend/Dockerfile
full-stack-fastapi-template/frontend/Dockerfile.playwright
full-stack-fastapi-template/frontend/index.html
full-stack-fastapi-template/frontend/nginx-backend-not-found.conf
full-stack-fastapi-template/frontend/nginx.conf
full-stack-fastapi-template/frontend/openapi-ts.config.ts
full-stack-fastapi-template/frontend/package.json
full-stack-fastapi-template/frontend/playwright.config.ts
full-stack-fastapi-template/frontend/README.md
full-stack-fastapi-template/frontend/tsconfig.build.json
full-stack-fastapi-template/frontend/tsconfig.json
full-stack-fastapi-template/frontend/tsconfig.node.json
full-stack-fastapi-template/frontend/vite.config.ts
full-stack-fastapi-template/frontend/public/assets/images/fastapi-icon-light.svg
full-stack-fastapi-template/frontend/public/assets/images/fastapi-icon.svg
full-stack-fastapi-template/frontend/public/assets/images/fastapi-logo-light.svg
full-stack-fastapi-template/frontend/public/assets/images/fastapi-logo.svg
full-stack-fastapi-template/frontend/public/assets/images/favicon.png
full-stack-fastapi-template/frontend/src/index.css
full-stack-fastapi-template/frontend/src/main.tsx
full-stack-fastapi-template/frontend/src/routeTree.gen.ts
full-stack-fastapi-template/frontend/src/utils.ts
full-stack-fastapi-template/frontend/src/vite-env.d.ts
full-stack-fastapi-template/frontend/src/client/index.ts
full-stack-fastapi-template/frontend/src/client/schemas.gen.ts
full-stack-fastapi-template/frontend/src/client/sdk.gen.ts
full-stack-fastapi-template/frontend/src/client/types.gen.ts
full-stack-fastapi-template/frontend/src/client/core/ApiError.ts
full-stack-fastapi-template/frontend/src/client/core/ApiRequestOptions.ts
full-stack-fastapi-template/frontend/src/client/core/ApiResult.ts
full-stack-fastapi-template/frontend/src/client/core/CancelablePromise.ts
full-stack-fastapi-template/frontend/src/client/core/OpenAPI.ts
full-stack-fastapi-template/frontend/src/client/core/request.ts
full-stack-fastapi-template/frontend/src/components/theme-provider.tsx
full-stack-fastapi-template/frontend/src/components/Sidebar/AppSidebar.tsx
full-stack-fastapi-template/frontend/src/components/Sidebar/Main.tsx
full-stack-fastapi-template/frontend/src/components/Sidebar/User.tsx
full-stack-fastapi-template/frontend/src/components/ui/alert.tsx
full-stack-fastapi-template/frontend/src/components/ui/avatar.tsx
full-stack-fastapi-template/frontend/src/components/ui/badge.tsx
full-stack-fastapi-template/frontend/src/components/ui/button-group.tsx
full-stack-fastapi-template/frontend/src/components/ui/button.tsx
full-stack-fastapi-template/frontend/src/components/ui/card.tsx
full-stack-fastapi-template/frontend/src/components/ui/checkbox.tsx
full-stack-fastapi-template/frontend/src/components/ui/dialog.tsx
full-stack-fastapi-template/frontend/src/components/ui/dropdown-menu.tsx
full-stack-fastapi-template/frontend/src/components/ui/form.tsx
full-stack-fastapi-template/frontend/src/components/ui/label.tsx
full-stack-fastapi-template/frontend/src/components/ui/loading-button.tsx
full-stack-fastapi-template/frontend/src/components/ui/pagination.tsx
full-stack-fastapi-template/frontend/src/components/ui/password-input.tsx
full-stack-fastapi-template/frontend/src/components/ui/select.tsx
full-stack-fastapi-template/frontend/src/components/ui/separator.tsx
full-stack-fastapi-template/frontend/src/components/ui/sheet.tsx
full-stack-fastapi-template/frontend/src/components/ui/sidebar.tsx
full-stack-fastapi-template/frontend/src/components/ui/skeleton.tsx
full-stack-fastapi-template/frontend/src/components/ui/sonner.tsx
full-stack-fastapi-template/frontend/src/components/ui/table.tsx
full-stack-fastapi-template/frontend/src/components/ui/tabs.tsx
full-stack-fastapi-template/frontend/src/components/UserSettings/ChangePassword.tsx
full-stack-fastapi-template/frontend/src/components/UserSettings/DeleteAccount.tsx
full-stack-fastapi-template/frontend/src/components/UserSettings/DeleteConfirmation.tsx
full-stack-fastapi-template/frontend/src/components/UserSettings/UserInformation.tsx
full-stack-fastapi-template/frontend/src/hooks/useAuth.ts
full-stack-fastapi-template/frontend/src/hooks/useCopyToClipboard.ts
full-stack-fastapi-template/frontend/src/hooks/useCustomToast.ts
full-stack-fastapi-template/frontend/src/hooks/useMobile.ts
full-stack-fastapi-template/frontend/src/lib/utils.ts
full-stack-fastapi-template/frontend/src/routes/__root.tsx
full-stack-fastapi-template/frontend/src/routes/_layout.tsx
full-stack-fastapi-template/frontend/src/routes/login.tsx
full-stack-fastapi-template/frontend/src/routes/recover-password.tsx
full-stack-fastapi-template/frontend/src/routes/reset-password.tsx
full-stack-fastapi-template/frontend/src/routes/signup.tsx
full-stack-fastapi-template/frontend/src/routes/_layout/admin.tsx
full-stack-fastapi-template/frontend/src/routes/_layout/index.tsx
full-stack-fastapi-template/frontend/src/routes/_layout/items.tsx
full-stack-fastapi-template/frontend/src/routes/_layout/settings.tsx
full-stack-fastapi-template/frontend/tests/admin.spec.ts
full-stack-fastapi-template/frontend/tests/auth.setup.ts
full-stack-fastapi-template/frontend/tests/config.ts
full-stack-fastapi-template/frontend/tests/items.spec.ts
full-stack-fastapi-template/frontend/tests/login.spec.ts
full-stack-fastapi-template/frontend/tests/reset-password.spec.ts
full-stack-fastapi-template/frontend/tests/sign-up.spec.ts
full-stack-fastapi-template/frontend/tests/user-settings.spec.ts
full-stack-fastapi-template/frontend/tests/utils/mailcatcher.ts
full-stack-fastapi-template/frontend/tests/utils/privateApi.ts
full-stack-fastapi-template/frontend/tests/utils/random.ts
full-stack-fastapi-template/frontend/tests/utils/user.ts
full-stack-fastapi-template/hooks/post_gen_project.py
full-stack-fastapi-template/img/dashboard-dark.png
full-stack-fastapi-template/img/dashboard-items.png
full-stack-fastapi-template/img/dashboard.png
full-stack-fastapi-template/img/docs.png
full-stack-fastapi-template/img/github-social-preview.png
full-stack-fastapi-template/img/github-social-preview.svg
full-stack-fastapi-template/img/login.png
full-stack-fastapi-template/scripts/add_latest_release_date.py
full-stack-fastapi-template/scripts/generate-client.sh
full-stack-fastapi-template/scripts/test-local.sh
full-stack-fastapi-template/scripts/test.sh
skillforge/
skillforge/backend/package-lock.json
skillforge/backend/package.json
skillforge/backend/server.js
skillforge/backend/routes/analyze.js
skillforge/backend/services/outputBuilder.js
skillforge/backend/services/patternEngine.js
skillforge/backend/services/repoFetcher.js

(File list truncated. Use list_files on specific subdirectories if you need to explore further.)
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

I'll analyze the codebase structure and create a Bob Skill file for API Endpoint Generation specific to this FastAPI + SQLModel + SessionDep setup. Let me first examine the key files to understand the patterns used.

<read_file>
<args>
<file>
<path>full-stack-fastapi-template/backend/app/api/routes/items.py</path>
</file>
<file>
<path>full-stack-fastapi-template/backend/app/api/routes/users.py</path>
</file>
<file>
<path>full-stack-fastapi-template/backend/app/api/deps.py</path>
</file>
<file>
<path>full-stack-fastapi-template/backend/app/models.py</path>
</file>
<file>
<path>full-stack-fastapi-template/backend/app/crud.py</path>
</file>
</args>
</read_file>

---

**User:**

[read_file for 5 files] Result:
<files>
<file><path>full-stack-fastapi-template/backend/app/api/routes/items.py</path>
<content lines="1-113">
  1 | import uuid
  2 | from typing import Any
  3 | 
  4 | from fastapi import APIRouter, HTTPException
  5 | from sqlmodel import col, func, select
  6 | 
  7 | from app.api.deps import CurrentUser, SessionDep
  8 | from app.models import Item, ItemCreate, ItemPublic, ItemsPublic, ItemUpdate, Message
  9 | 
 10 | router = APIRouter(prefix="/items", tags=["items"])
 11 | 
 12 | 
 13 | @router.get("/", response_model=ItemsPublic)
 14 | def read_items(
 15 |     session: SessionDep, current_user: CurrentUser, skip: int = 0, limit: int = 100
 16 | ) -> Any:
 17 |     """
 18 |     Retrieve items.
 19 |     """
 20 | 
 21 |     if current_user.is_superuser:
 22 |         count_statement = select(func.count()).select_from(Item)
 23 |         count = session.exec(count_statement).one()
 24 |         statement = (
 25 |             select(Item).order_by(col(Item.created_at).desc()).offset(skip).limit(limit)
 26 |         )
 27 |         items = session.exec(statement).all()
 28 |     else:
 29 |         count_statement = (
 30 |             select(func.count())
 31 |             .select_from(Item)
 32 |             .where(Item.owner_id == current_user.id)
 33 |         )
 34 |         count = session.exec(count_statement).one()
 35 |         statement = (
 36 |             select(Item)
 37 |             .where(Item.owner_id == current_user.id)
 38 |             .order_by(col(Item.created_at).desc())
 39 |             .offset(skip)
 40 |             .limit(limit)
 41 |         )
 42 |         items = session.exec(statement).all()
 43 | 
 44 |     items_public = [ItemPublic.model_validate(item) for item in items]
 45 |     return ItemsPublic(data=items_public, count=count)
 46 | 
 47 | 
 48 | @router.get("/{id}", response_model=ItemPublic)
 49 | def read_item(session: SessionDep, current_user: CurrentUser, id: uuid.UUID) -> Any:
 50 |     """
 51 |     Get item by ID.
 52 |     """
 53 |     item = session.get(Item, id)
 54 |     if not item:
 55 |         raise HTTPException(status_code=404, detail="Item not found")
 56 |     if not current_user.is_superuser and (item.owner_id != current_user.id):
 57 |         raise HTTPException(status_code=403, detail="Not enough permissions")
 58 |     return item
 59 | 
 60 | 
 61 | @router.post("/", response_model=ItemPublic)
 62 | def create_item(
 63 |     *, session: SessionDep, current_user: CurrentUser, item_in: ItemCreate
 64 | ) -> Any:
 65 |     """
 66 |     Create new item.
 67 |     """
 68 |     item = Item.model_validate(item_in, update={"owner_id": current_user.id})
 69 |     session.add(item)
 70 |     session.commit()
 71 |     session.refresh(item)
 72 |     return item
 73 | 
 74 | 
 75 | @router.put("/{id}", response_model=ItemPublic)
 76 | def update_item(
 77 |     *,
 78 |     session: SessionDep,
 79 |     current_user: CurrentUser,
 80 |     id: uuid.UUID,
 81 |     item_in: ItemUpdate,
 82 | ) -> Any:
 83 |     """
 84 |     Update an item.
 85 |     """
 86 |     item = session.get(Item, id)
 87 |     if not item:
 88 |         raise HTTPException(status_code=404, detail="Item not found")
 89 |     if not current_user.is_superuser and (item.owner_id != current_user.id):
 90 |         raise HTTPException(status_code=403, detail="Not enough permissions")
 91 |     update_dict = item_in.model_dump(exclude_unset=True)
 92 |     item.sqlmodel_update(update_dict)
 93 |     session.add(item)
 94 |     session.commit()
 95 |     session.refresh(item)
 96 |     return item
 97 | 
 98 | 
 99 | @router.delete("/{id}")
100 | def delete_item(
101 |     session: SessionDep, current_user: CurrentUser, id: uuid.UUID
102 | ) -> Message:
103 |     """
104 |     Delete an item.
105 |     """
106 |     item = session.get(Item, id)
107 |     if not item:
108 |         raise HTTPException(status_code=404, detail="Item not found")
109 |     if not current_user.is_superuser and (item.owner_id != current_user.id):
110 |         raise HTTPException(status_code=403, detail="Not enough permissions")
111 |     session.delete(item)
112 |     session.commit()
113 |     return Message(message="Item deleted successfully")
</content>
</file>
<file><path>full-stack-fastapi-template/backend/app/api/routes/users.py</path>
<content lines="1-232">
  1 | import uuid
  2 | from typing import Any
  3 | 
  4 | from fastapi import APIRouter, Depends, HTTPException
  5 | from sqlmodel import col, delete, func, select
  6 | 
  7 | from app import crud
  8 | from app.api.deps import (
  9 |     CurrentUser,
 10 |     SessionDep,
 11 |     get_current_active_superuser,
 12 | )
 13 | from app.core.config import settings
 14 | from app.core.security import get_password_hash, verify_password
 15 | from app.models import (
 16 |     Item,
 17 |     Message,
 18 |     UpdatePassword,
 19 |     User,
 20 |     UserCreate,
 21 |     UserPublic,
 22 |     UserRegister,
 23 |     UsersPublic,
 24 |     UserUpdate,
 25 |     UserUpdateMe,
 26 | )
 27 | from app.utils import generate_new_account_email, send_email
 28 | 
 29 | router = APIRouter(prefix="/users", tags=["users"])
 30 | 
 31 | 
 32 | @router.get(
 33 |     "/",
 34 |     dependencies=[Depends(get_current_active_superuser)],
 35 |     response_model=UsersPublic,
 36 | )
 37 | def read_users(session: SessionDep, skip: int = 0, limit: int = 100) -> Any:
 38 |     """
 39 |     Retrieve users.
 40 |     """
 41 | 
 42 |     count_statement = select(func.count()).select_from(User)
 43 |     count = session.exec(count_statement).one()
 44 | 
 45 |     statement = (
 46 |         select(User).order_by(col(User.created_at).desc()).offset(skip).limit(limit)
 47 |     )
 48 |     users = session.exec(statement).all()
 49 | 
 50 |     users_public = [UserPublic.model_validate(user) for user in users]
 51 |     return UsersPublic(data=users_public, count=count)
 52 | 
 53 | 
 54 | @router.post(
 55 |     "/", dependencies=[Depends(get_current_active_superuser)], response_model=UserPublic
 56 | )
 57 | def create_user(*, session: SessionDep, user_in: UserCreate) -> Any:
 58 |     """
 59 |     Create new user.
 60 |     """
 61 |     user = crud.get_user_by_email(session=session, email=user_in.email)
 62 |     if user:
 63 |         raise HTTPException(
 64 |             status_code=400,
 65 |             detail="The user with this email already exists in the system.",
 66 |         )
 67 | 
 68 |     user = crud.create_user(session=session, user_create=user_in)
 69 |     if settings.emails_enabled and user_in.email:
 70 |         email_data = generate_new_account_email(
 71 |             email_to=user_in.email, username=user_in.email, password=user_in.password
 72 |         )
 73 |         send_email(
 74 |             email_to=user_in.email,
 75 |             subject=email_data.subject,
 76 |             html_content=email_data.html_content,
 77 |         )
 78 |     return user
 79 | 
 80 | 
 81 | @router.patch("/me", response_model=UserPublic)
 82 | def update_user_me(
 83 |     *, session: SessionDep, user_in: UserUpdateMe, current_user: CurrentUser
 84 | ) -> Any:
 85 |     """
 86 |     Update own user.
 87 |     """
 88 | 
 89 |     if user_in.email:
 90 |         existing_user = crud.get_user_by_email(session=session, email=user_in.email)
 91 |         if existing_user and existing_user.id != current_user.id:
 92 |             raise HTTPException(
 93 |                 status_code=409, detail="User with this email already exists"
 94 |             )
 95 |     user_data = user_in.model_dump(exclude_unset=True)
 96 |     current_user.sqlmodel_update(user_data)
 97 |     session.add(current_user)
 98 |     session.commit()
 99 |     session.refresh(current_user)
100 |     return current_user
101 | 
102 | 
103 | @router.patch("/me/password", response_model=Message)
104 | def update_password_me(
105 |     *, session: SessionDep, body: UpdatePassword, current_user: CurrentUser
106 | ) -> Any:
107 |     """
108 |     Update own password.
109 |     """
110 |     verified, _ = verify_password(body.current_password, current_user.hashed_password)
111 |     if not verified:
112 |         raise HTTPException(status_code=400, detail="Incorrect password")
113 |     if body.current_password == body.new_password:
114 |         raise HTTPException(
115 |             status_code=400, detail="New password cannot be the same as the current one"
116 |         )
117 |     hashed_password = get_password_hash(body.new_password)
118 |     current_user.hashed_password = hashed_password
119 |     session.add(current_user)
120 |     session.commit()
121 |     return Message(message="Password updated successfully")
122 | 
123 | 
124 | @router.get("/me", response_model=UserPublic)
125 | def read_user_me(current_user: CurrentUser) -> Any:
126 |     """
127 |     Get current user.
128 |     """
129 |     return current_user
130 | 
131 | 
132 | @router.delete("/me", response_model=Message)
133 | def delete_user_me(session: SessionDep, current_user: CurrentUser) -> Any:
134 |     """
135 |     Delete own user.
136 |     """
137 |     if current_user.is_superuser:
138 |         raise HTTPException(
139 |             status_code=403, detail="Super users are not allowed to delete themselves"
140 |         )
141 |     session.delete(current_user)
142 |     session.commit()
143 |     return Message(message="User deleted successfully")
144 | 
145 | 
146 | @router.post("/signup", response_model=UserPublic)
147 | def register_user(session: SessionDep, user_in: UserRegister) -> Any:
148 |     """
149 |     Create new user without the need to be logged in.
150 |     """
151 |     user = crud.get_user_by_email(session=session, email=user_in.email)
152 |     if user:
153 |         raise HTTPException(
154 |             status_code=400,
155 |             detail="The user with this email already exists in the system",
156 |         )
157 |     user_create = UserCreate.model_validate(user_in)
158 |     user = crud.create_user(session=session, user_create=user_create)
159 |     return user
160 | 
161 | 
162 | @router.get("/{user_id}", response_model=UserPublic)
163 | def read_user_by_id(
164 |     user_id: uuid.UUID, session: SessionDep, current_user: CurrentUser
165 | ) -> Any:
166 |     """
167 |     Get a specific user by id.
168 |     """
169 |     user = session.get(User, user_id)
170 |     if user == current_user:
171 |         return user
172 |     if not current_user.is_superuser:
173 |         raise HTTPException(
174 |             status_code=403,
175 |             detail="The user doesn't have enough privileges",
176 |         )
177 |     if user is None:
178 |         raise HTTPException(status_code=404, detail="User not found")
179 |     return user
180 | 
181 | 
182 | @router.patch(
183 |     "/{user_id}",
184 |     dependencies=[Depends(get_current_active_superuser)],
185 |     response_model=UserPublic,
186 | )
187 | def update_user(
188 |     *,
189 |     session: SessionDep,
190 |     user_id: uuid.UUID,
191 |     user_in: UserUpdate,
192 | ) -> Any:
193 |     """
194 |     Update a user.
195 |     """
196 | 
197 |     db_user = session.get(User, user_id)
198 |     if not db_user:
199 |         raise HTTPException(
200 |             status_code=404,
201 |             detail="The user with this id does not exist in the system",
202 |         )
203 |     if user_in.email:
204 |         existing_user = crud.get_user_by_email(session=session, email=user_in.email)
205 |         if existing_user and existing_user.id != user_id:
206 |             raise HTTPException(
207 |                 status_code=409, detail="User with this email already exists"
208 |             )
209 | 
210 |     db_user = crud.update_user(session=session, db_user=db_user, user_in=user_in)
211 |     return db_user
212 | 
213 | 
214 | @router.delete("/{user_id}", dependencies=[Depends(get_current_active_superuser)])
215 | def delete_user(
216 |     session: SessionDep, current_user: CurrentUser, user_id: uuid.UUID
217 | ) -> Message:
218 |     """
219 |     Delete a user.
220 |     """
221 |     user = session.get(User, user_id)
222 |     if not user:
223 |         raise HTTPException(status_code=404, detail="User not found")
224 |     if user == current_user:
225 |         raise HTTPException(
226 |             status_code=403, detail="Super users are not allowed to delete themselves"
227 |         )
228 |     statement = delete(Item).where(col(Item.owner_id) == user_id)
229 |     session.exec(statement)
230 |     session.delete(user)
231 |     session.commit()
232 |     return Message(message="User deleted successfully")
</content>
</file>
<file><path>full-stack-fastapi-template/backend/app/api/deps.py</path>
<content lines="1-57">
 1 | from collections.abc import Generator
 2 | from typing import Annotated
 3 | 
 4 | import jwt
 5 | from fastapi import Depends, HTTPException, status
 6 | from fastapi.security import OAuth2PasswordBearer
 7 | from jwt.exceptions import InvalidTokenError
 8 | from pydantic import ValidationError
 9 | from sqlmodel import Session
10 | 
11 | from app.core import security
12 | from app.core.config import settings
13 | from app.core.db import engine
14 | from app.models import TokenPayload, User
15 | 
16 | reusable_oauth2 = OAuth2PasswordBearer(
17 |     tokenUrl=f"{settings.API_V1_STR}/login/access-token"
18 | )
19 | 
20 | 
21 | def get_db() -> Generator[Session, None, None]:
22 |     with Session(engine) as session:
23 |         yield session
24 | 
25 | 
26 | SessionDep = Annotated[Session, Depends(get_db)]
27 | TokenDep = Annotated[str, Depends(reusable_oauth2)]
28 | 
29 | 
30 | def get_current_user(session: SessionDep, token: TokenDep) -> User:
31 |     try:
32 |         payload = jwt.decode(
33 |             token, settings.SECRET_KEY, algorithms=[security.ALGORITHM]
34 |         )
35 |         token_data = TokenPayload(**payload)
36 |     except (InvalidTokenError, ValidationError):
37 |         raise HTTPException(
38 |             status_code=status.HTTP_403_FORBIDDEN,
39 |             detail="Could not validate credentials",
40 |         )
41 |     user = session.get(User, token_data.sub)
42 |     if not user:
43 |         raise HTTPException(status_code=404, detail="User not found")
44 |     if not user.is_active:
45 |         raise HTTPException(status_code=400, detail="Inactive user")
46 |     return user
47 | 
48 | 
49 | CurrentUser = Annotated[User, Depends(get_current_user)]
50 | 
51 | 
52 | def get_current_active_superuser(current_user: CurrentUser) -> User:
53 |     if not current_user.is_superuser:
54 |         raise HTTPException(
55 |             status_code=403, detail="The user doesn't have enough privileges"
56 |         )
57 |     return current_user
</content>
</file>
<file><path>full-stack-fastapi-template/backend/app/models.py</path>
<content lines="1-129">
  1 | import uuid
  2 | from datetime import datetime, timezone
  3 | 
  4 | from pydantic import EmailStr
  5 | from sqlalchemy import DateTime
  6 | from sqlmodel import Field, Relationship, SQLModel
  7 | 
  8 | 
  9 | def get_datetime_utc() -> datetime:
 10 |     return datetime.now(timezone.utc)
 11 | 
 12 | 
 13 | # Shared properties
 14 | class UserBase(SQLModel):
 15 |     email: EmailStr = Field(unique=True, index=True, max_length=255)
 16 |     is_active: bool = True
 17 |     is_superuser: bool = False
 18 |     full_name: str | None = Field(default=None, max_length=255)
 19 | 
 20 | 
 21 | # Properties to receive via API on creation
 22 | class UserCreate(UserBase):
 23 |     password: str = Field(min_length=8, max_length=128)
 24 | 
 25 | 
 26 | class UserRegister(SQLModel):
 27 |     email: EmailStr = Field(max_length=255)
 28 |     password: str = Field(min_length=8, max_length=128)
 29 |     full_name: str | None = Field(default=None, max_length=255)
 30 | 
 31 | 
 32 | # Properties to receive via API on update, all are optional
 33 | class UserUpdate(UserBase):
 34 |     email: EmailStr | None = Field(default=None, max_length=255)  # type: ignore[assignment]
 35 |     password: str | None = Field(default=None, min_length=8, max_length=128)
 36 | 
 37 | 
 38 | class UserUpdateMe(SQLModel):
 39 |     full_name: str | None = Field(default=None, max_length=255)
 40 |     email: EmailStr | None = Field(default=None, max_length=255)
 41 | 
 42 | 
 43 | class UpdatePassword(SQLModel):
 44 |     current_password: str = Field(min_length=8, max_length=128)
 45 |     new_password: str = Field(min_length=8, max_length=128)
 46 | 
 47 | 
 48 | # Database model, database table inferred from class name
 49 | class User(UserBase, table=True):
 50 |     id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
 51 |     hashed_password: str
 52 |     created_at: datetime | None = Field(
 53 |         default_factory=get_datetime_utc,
 54 |         sa_type=DateTime(timezone=True),  # type: ignore
 55 |     )
 56 |     items: list["Item"] = Relationship(back_populates="owner", cascade_delete=True)
 57 | 
 58 | 
 59 | # Properties to return via API, id is always required
 60 | class UserPublic(UserBase):
 61 |     id: uuid.UUID
 62 |     created_at: datetime | None = None
 63 | 
 64 | 
 65 | class UsersPublic(SQLModel):
 66 |     data: list[UserPublic]
 67 |     count: int
 68 | 
 69 | 
 70 | # Shared properties
 71 | class ItemBase(SQLModel):
 72 |     title: str = Field(min_length=1, max_length=255)
 73 |     description: str | None = Field(default=None, max_length=255)
 74 | 
 75 | 
 76 | # Properties to receive on item creation
 77 | class ItemCreate(ItemBase):
 78 |     pass
 79 | 
 80 | 
 81 | # Properties to receive on item update
 82 | class ItemUpdate(ItemBase):
 83 |     title: str | None = Field(default=None, min_length=1, max_length=255)  # type: ignore[assignment]
 84 | 
 85 | 
 86 | # Database model, database table inferred from class name
 87 | class Item(ItemBase, table=True):
 88 |     id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
 89 |     created_at: datetime | None = Field(
 90 |         default_factory=get_datetime_utc,
 91 |         sa_type=DateTime(timezone=True),  # type: ignore
 92 |     )
 93 |     owner_id: uuid.UUID = Field(
 94 |         foreign_key="user.id", nullable=False, ondelete="CASCADE"
 95 |     )
 96 |     owner: User | None = Relationship(back_populates="items")
 97 | 
 98 | 
 99 | # Properties to return via API, id is always required
100 | class ItemPublic(ItemBase):
101 |     id: uuid.UUID
102 |     owner_id: uuid.UUID
103 |     created_at: datetime | None = None
104 | 
105 | 
106 | class ItemsPublic(SQLModel):
107 |     data: list[ItemPublic]
108 |     count: int
109 | 
110 | 
111 | # Generic message
112 | class Message(SQLModel):
113 |     message: str
114 | 
115 | 
116 | # JSON payload containing access token
117 | class Token(SQLModel):
118 |     access_token: str
119 |     token_type: str = "bearer"
120 | 
121 | 
122 | # Contents of JWT token
123 | class TokenPayload(SQLModel):
124 |     sub: str | None = None
125 | 
126 | 
127 | class NewPassword(SQLModel):
128 |     token: str
129 |     new_password: str = Field(min_length=8, max_length=128)
</content>
</file>
<file><path>full-stack-fastapi-template/backend/app/crud.py</path>
<content lines="1-68">
 1 | import uuid
 2 | from typing import Any
 3 | 
 4 | from sqlmodel import Session, select
 5 | 
 6 | from app.core.security import get_password_hash, verify_password
 7 | from app.models import Item, ItemCreate, User, UserCreate, UserUpdate
 8 | 
 9 | 
10 | def create_user(*, session: Session, user_create: UserCreate) -> User:
11 |     db_obj = User.model_validate(
12 |         user_create, update={"hashed_password": get_password_hash(user_create.password)}
13 |     )
14 |     session.add(db_obj)
15 |     session.commit()
16 |     session.refresh(db_obj)
17 |     return db_obj
18 | 
19 | 
20 | def update_user(*, session: Session, db_user: User, user_in: UserUpdate) -> Any:
21 |     user_data = user_in.model_dump(exclude_unset=True)
22 |     extra_data = {}
23 |     if "password" in user_data:
24 |         password = user_data["password"]
25 |         hashed_password = get_password_hash(password)
26 |         extra_data["hashed_password"] = hashed_password
27 |     db_user.sqlmodel_update(user_data, update=extra_data)
28 |     session.add(db_user)
29 |     session.commit()
30 |     session.refresh(db_user)
31 |     return db_user
32 | 
33 | 
34 | def get_user_by_email(*, session: Session, email: str) -> User | None:
35 |     statement = select(User).where(User.email == email)
36 |     session_user = session.exec(statement).first()
37 |     return session_user
38 | 
39 | 
40 | # Dummy hash to use for timing attack prevention when user is not found
41 | # This is an Argon2 hash of a random password, used to ensure constant-time comparison
42 | DUMMY_HASH = "$argon2id$v=19$m=65536,t=3,p=4$MjQyZWE1MzBjYjJlZTI0Yw$YTU4NGM5ZTZmYjE2NzZlZjY0ZWY3ZGRkY2U2OWFjNjk"
43 | 
44 | 
45 | def authenticate(*, session: Session, email: str, password: str) -> User | None:
46 |     db_user = get_user_by_email(session=session, email=email)
47 |     if not db_user:
48 |         # Prevent timing attacks by running password verification even when user doesn't exist
49 |         # This ensures the response time is similar whether or not the email exists
50 |         verify_password(password, DUMMY_HASH)
51 |         return None
52 |     verified, updated_password_hash = verify_password(password, db_user.hashed_password)
53 |     if not verified:
54 |         return None
55 |     if updated_password_hash:
56 |         db_user.hashed_password = updated_password_hash
57 |         session.add(db_user)
58 |         session.commit()
59 |         session.refresh(db_user)
60 |     return db_user
61 | 
62 | 
63 | def create_item(*, session: Session, item_in: ItemCreate, owner_id: uuid.UUID) -> Item:
64 |     db_item = Item.model_validate(item_in, update={"owner_id": owner_id})
65 |     session.add(db_item)
66 |     session.commit()
67 |     session.refresh(db_item)
68 |     return db_item
</content>
</file>
</files>
<environment_details>
# VSCode Visible Files
skillforge\bob_sessions\exports\bob_task_may-16-2026_2-42-49-am.md

# VSCode Open Tabs
skillforge/bob_sessions/exports/bob_task_may-16-2026_2-42-49-am.md

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T21:55:20.957Z
User time zone: Asia/Calcutta, UTC+5:30

# Current Cost
$0.02

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

Now I'll create a comprehensive Bob Skill file for API Endpoint Generation specific to this FastAPI + SQLModel + SessionDep codebase with uv package manager.

<write_to_file>
<path>API_Endpoint_Generator.md</path>
<content>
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
</content>
<line_count>642</line_count>
</write_to_file>

---

**User:**

[write_to_file for 'API_Endpoint_Generator.md'] Result:
<file_write_result>
<path>API_Endpoint_Generator.md</path>
<operation>created</operation>
<notice>
<i>You do not need to re-read the file, as you have seen all changes</i>
<i>Proceed with the task using these changes as the new baseline.</i>
</notice>
</file_write_result>

<environment_details>
# VSCode Visible Files
API_Endpoint_Generator.md

# VSCode Open Tabs
API_Endpoint_Generator.md

# Current Time
Current time in ISO 8601 UTC format: 2026-05-15T21:56:33.225Z
User time zone: Asia/Calcutta, UTC+5:30

# Current Cost
$0.07

# Review Exclusions
The following file patterns are excluded from code reviews:
- .vscode/**

# Current Mode
<slug>code</slug>
<name>💻 Code</name>
You have not created a todo list yet. Create one with `update_todo_list` if your task is complicated or involves multiple steps.
</environment_details>

---

**Assistant:**

<attempt_completion>
<result>
Created comprehensive Bob Skill file: **API_Endpoint_Generator.md**

This skill document is specifically tailored for the FastAPI + SQLModel + SessionDep codebase and includes:

✅ **Complete CRUD patterns** - All 5 standard endpoints (List, Get, Create, Update, Delete)
✅ **Codebase-specific patterns** - SessionDep, CurrentUser, UUID primary keys, datetime handling
✅ **Model structure** - Base, Create, Update, DB, Public, and Collection schemas
✅ **Authorization patterns** - Owner-based and superuser access control
✅ **Advanced patterns** - Search/filter, relationships, admin-only endpoints
✅ **Database migrations** - Alembic commands with uv package manager
✅ **Testing patterns** - Complete test examples
✅ **uv package manager** - All commands use uv (uv run, uv add, uv sync)
✅ **Best practices** - Security, performance, error handling
✅ **Complete checklist** - Step-by-step guide for new endpoints

The skill follows the exact patterns used in the codebase's `items.py` and `users.py` routes, making it immediately applicable for generating new API endpoints in this project.
</result>
</attempt_completion>

