# Database Migration Assistant - Alembic + SQLModel + PostgreSQL

## Skill Metadata
- **Skill Name**: Database Migration Assistant
- **Version**: 1.0.0
- **Category**: Database Management
- **Tech Stack**: Alembic, SQLModel, PostgreSQL, FastAPI, uv package manager
- **Complexity**: Intermediate to Advanced

## Description
Manage database schema migrations using Alembic for FastAPI applications with SQLModel ORM. Handle schema changes, data migrations, rollbacks, and maintain database version control with proper migration strategies for production environments.

## Prerequisites
- Alembic configured in `backend/alembic.ini`
- SQLModel models defined in `app/models.py`
- PostgreSQL database connection configured
- uv package manager installed
- Migration scripts location: `backend/app/alembic/versions/`

## Input Parameters
When using this skill, provide:
1. **Migration Type** (schema change, data migration, rollback)
2. **Model Changes** (new tables, columns, relationships, constraints)
3. **Migration Message** (descriptive message for the migration)
4. **Data Transformation** (if data migration is needed)

## Core Patterns

### 1. Basic Migration Workflow

```bash
# Navigate to backend directory
cd backend

# Generate automatic migration from model changes
uv run alembic revision --autogenerate -m "descriptive_message"

# Review generated migration file in app/alembic/versions/

# Apply migration to database
uv run alembic upgrade head

# Check current migration version
uv run alembic current

# View migration history
uv run alembic history --verbose
```

### 2. Migration File Structure

```python
# In backend/app/alembic/versions/xxxxx_migration_name.py

"""Migration description

Revision ID: xxxxx
Revises: yyyyy
Create Date: 2026-05-15 12:00:00.000000

"""
import sqlalchemy as sa
import sqlmodel.sql.sqltypes
from alembic import op

# revision identifiers, used by Alembic
revision = "xxxxx"
down_revision = "yyyyy"  # Previous migration ID
branch_labels = None
depends_on = None


def upgrade():
    """Apply migration changes"""
    # Add your upgrade operations here
    pass


def downgrade():
    """Revert migration changes"""
    # Add your downgrade operations here
    pass
```

### 3. Create New Table Migration

```python
def upgrade():
    op.create_table(
        "product",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("title", sqlmodel.sql.sqltypes.AutoString(length=255), nullable=False),
        sa.Column("description", sqlmodel.sql.sqltypes.AutoString(length=255), nullable=True),
        sa.Column("price", sa.Numeric(precision=10, scale=2), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("owner_id", sa.UUID(), nullable=False),
        sa.ForeignKeyConstraint(
            ["owner_id"],
            ["user.id"],
            ondelete="CASCADE"
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(op.f("ix_product_title"), "product", ["title"], unique=False)


def downgrade():
    op.drop_index(op.f("ix_product_title"), table_name="product")
    op.drop_table("product")
```

### 4. Add Column Migration

```python
def upgrade():
    # Add new column
    op.add_column(
        "item",
        sa.Column("status", sqlmodel.sql.sqltypes.AutoString(length=50), nullable=True)
    )
    
    # Set default value for existing rows
    op.execute("UPDATE item SET status = 'active' WHERE status IS NULL")
    
    # Make column non-nullable after setting defaults
    op.alter_column("item", "status", nullable=False)


def downgrade():
    op.drop_column("item", "status")
```

### 5. Modify Column Migration

```python
def upgrade():
    # Change column type
    op.alter_column(
        "item",
        "title",
        existing_type=sqlmodel.sql.sqltypes.AutoString(length=255),
        type_=sqlmodel.sql.sqltypes.AutoString(length=500),
        existing_nullable=False
    )
    
    # Add constraint
    op.create_check_constraint(
        "check_title_length",
        "item",
        "length(title) >= 3"
    )


def downgrade():
    op.drop_constraint("check_title_length", "item", type_="check")
    op.alter_column(
        "item",
        "title",
        existing_type=sqlmodel.sql.sqltypes.AutoString(length=500),
        type_=sqlmodel.sql.sqltypes.AutoString(length=255),
        existing_nullable=False
    )
```

### 6. Add Foreign Key Migration

```python
def upgrade():
    # Add foreign key column
    op.add_column(
        "order",
        sa.Column("customer_id", sa.UUID(), nullable=True)
    )
    
    # Create foreign key constraint
    op.create_foreign_key(
        "fk_order_customer_id",
        "order",
        "user",
        ["customer_id"],
        ["id"],
        ondelete="SET NULL"
    )
    
    # Create index for performance
    op.create_index(
        op.f("ix_order_customer_id"),
        "order",
        ["customer_id"],
        unique=False
    )


def downgrade():
    op.drop_index(op.f("ix_order_customer_id"), table_name="order")
    op.drop_constraint("fk_order_customer_id", "order", type_="foreignkey")
    op.drop_column("order", "customer_id")
```

### 7. Create Index Migration

```python
def upgrade():
    # Single column index
    op.create_index(
        op.f("ix_item_created_at"),
        "item",
        ["created_at"],
        unique=False
    )
    
    # Composite index
    op.create_index(
        "ix_item_owner_created",
        "item",
        ["owner_id", "created_at"],
        unique=False
    )
    
    # Unique index
    op.create_index(
        op.f("ix_product_sku"),
        "product",
        ["sku"],
        unique=True
    )


def downgrade():
    op.drop_index(op.f("ix_product_sku"), table_name="product")
    op.drop_index("ix_item_owner_created", table_name="item")
    op.drop_index(op.f("ix_item_created_at"), table_name="item")
```

### 8. Data Migration Pattern

```python
from sqlalchemy import table, column
from sqlalchemy.sql import select

def upgrade():
    # Define table structure for data operations
    item_table = table(
        "item",
        column("id", sa.UUID()),
        column("status", sa.String()),
        column("is_active", sa.Boolean())
    )
    
    # Add new column
    op.add_column("item", sa.Column("status", sa.String(50), nullable=True))
    
    # Migrate data from old column to new column
    connection = op.get_bind()
    connection.execute(
        item_table.update().values(
            status=sa.case(
                (item_table.c.is_active == True, "active"),
                else_="inactive"
            )
        )
    )
    
    # Make new column non-nullable
    op.alter_column("item", "status", nullable=False)
    
    # Drop old column
    op.drop_column("item", "is_active")


def downgrade():
    # Reverse the migration
    op.add_column("item", sa.Column("is_active", sa.Boolean(), nullable=True))
    
    connection = op.get_bind()
    item_table = table("item", column("status", sa.String()), column("is_active", sa.Boolean()))
    connection.execute(
        item_table.update().values(
            is_active=sa.case(
                (item_table.c.status == "active", True),
                else_=False
            )
        )
    )
    
    op.alter_column("item", "is_active", nullable=False)
    op.drop_column("item", "status")
```

### 9. Rename Table/Column Migration

```python
def upgrade():
    # Rename table
    op.rename_table("old_table_name", "new_table_name")
    
    # Rename column
    op.alter_column("item", "old_column_name", new_column_name="new_column_name")


def downgrade():
    op.alter_column("item", "new_column_name", new_column_name="old_column_name")
    op.rename_table("new_table_name", "old_table_name")
```

### 10. Add Cascade Delete Migration

```python
def upgrade():
    # Drop existing foreign key
    op.drop_constraint("item_owner_id_fkey", "item", type_="foreignkey")
    
    # Recreate with CASCADE
    op.create_foreign_key(
        "item_owner_id_fkey",
        "item",
        "user",
        ["owner_id"],
        ["id"],
        ondelete="CASCADE"
    )


def downgrade():
    op.drop_constraint("item_owner_id_fkey", "item", type_="foreignkey")
    op.create_foreign_key(
        "item_owner_id_fkey",
        "item",
        "user",
        ["owner_id"],
        ["id"]
    )
```

## Advanced Patterns

### Manual Migration Creation

```bash
# Create empty migration file for manual editing
uv run alembic revision -m "custom_migration"

# Create migration with specific revision ID
uv run alembic revision -m "migration_name" --rev-id "custom_id"
```

### Branching and Merging

```bash
# Create branch point
uv run alembic revision -m "branch_point" --branch-label "feature_branch"

# Merge branches
uv run alembic merge -m "merge_branches" head1 head2
```

### Partial Migrations

```bash
# Upgrade to specific revision
uv run alembic upgrade <revision_id>

# Upgrade by relative steps
uv run alembic upgrade +2  # Upgrade 2 versions forward

# Downgrade to specific revision
uv run alembic downgrade <revision_id>

# Downgrade by relative steps
uv run alembic downgrade -1  # Downgrade 1 version back

# Downgrade to base (remove all migrations)
uv run alembic downgrade base
```

### SQL Generation Without Execution

```bash
# Generate SQL for upgrade without executing
uv run alembic upgrade head --sql > migration.sql

# Generate SQL for downgrade
uv run alembic downgrade -1 --sql > rollback.sql
```

### Offline Migration Mode

```python
# In app/alembic/env.py for offline mode
def run_migrations_offline():
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()
```

## Migration Best Practices

### 1. Always Review Auto-Generated Migrations

```bash
# After generating migration
uv run alembic revision --autogenerate -m "add_product_table"

# IMPORTANT: Review the file in app/alembic/versions/
# Check for:
# - Correct column types
# - Proper constraints
# - Index creation
# - Foreign key relationships
# - Data loss risks
```

### 2. Test Migrations Locally First

```bash
# Test upgrade
uv run alembic upgrade head

# Test downgrade
uv run alembic downgrade -1

# Test upgrade again
uv run alembic upgrade head
```

### 3. Handle Nullable Columns Carefully

```python
def upgrade():
    # Step 1: Add column as nullable
    op.add_column("item", sa.Column("new_field", sa.String(100), nullable=True))
    
    # Step 2: Set default values for existing rows
    op.execute("UPDATE item SET new_field = 'default_value' WHERE new_field IS NULL")
    
    # Step 3: Make column non-nullable
    op.alter_column("item", "new_field", nullable=False)
```

### 4. Use Transactions for Data Migrations

```python
def upgrade():
    connection = op.get_bind()
    
    # Start transaction (automatic in Alembic)
    try:
        # Perform data operations
        connection.execute(...)
        # Transaction commits automatically if no errors
    except Exception as e:
        # Transaction rolls back automatically on error
        raise
```

### 5. Add Descriptive Comments

```python
def upgrade():
    # Add status column to track item lifecycle
    # Default to 'draft' for backward compatibility
    op.add_column(
        "item",
        sa.Column("status", sa.String(50), nullable=False, server_default="draft")
    )
    
    # Remove server default after initial migration
    op.alter_column("item", "status", server_default=None)
```

## Common Migration Scenarios

### Scenario 1: Add New Model with Relationships

```python
# 1. Define model in app/models.py
# 2. Generate migration
# 3. Review and apply

def upgrade():
    # Create main table
    op.create_table(
        "order",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("total", sa.Numeric(10, 2), nullable=False),
        sa.Column("status", sa.String(50), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("customer_id", sa.UUID(), nullable=False),
        sa.ForeignKeyConstraint(["customer_id"], ["user.id"], ondelete="CASCADE"),
        sa.PrimaryKeyConstraint("id")
    )
    
    # Create related table
    op.create_table(
        "order_item",
        sa.Column("id", sa.UUID(), nullable=False),
        sa.Column("order_id", sa.UUID(), nullable=False),
        sa.Column("product_id", sa.UUID(), nullable=False),
        sa.Column("quantity", sa.Integer(), nullable=False),
        sa.Column("price", sa.Numeric(10, 2), nullable=False),
        sa.ForeignKeyConstraint(["order_id"], ["order.id"], ondelete="CASCADE"),
        sa.ForeignKeyConstraint(["product_id"], ["product.id"]),
        sa.PrimaryKeyConstraint("id")
    )
    
    # Add indexes
    op.create_index(op.f("ix_order_customer_id"), "order", ["customer_id"])
    op.create_index(op.f("ix_order_item_order_id"), "order_item", ["order_id"])
```

### Scenario 2: Change Primary Key Type

```python
def upgrade():
    # This is complex and requires careful handling
    # 1. Create new column
    op.add_column("item", sa.Column("new_id", sa.UUID(), nullable=True))
    
    # 2. Populate new IDs
    connection = op.get_bind()
    connection.execute("UPDATE item SET new_id = uuid_generate_v4()")
    
    # 3. Drop foreign keys referencing old ID
    op.drop_constraint("related_table_item_id_fkey", "related_table", type_="foreignkey")
    
    # 4. Drop old primary key
    op.drop_constraint("item_pkey", "item", type_="primary")
    
    # 5. Drop old ID column
    op.drop_column("item", "id")
    
    # 6. Rename new column
    op.alter_column("item", "new_id", new_column_name="id", nullable=False)
    
    # 7. Create new primary key
    op.create_primary_key("item_pkey", "item", ["id"])
    
    # 8. Recreate foreign keys
    op.create_foreign_key(
        "related_table_item_id_fkey",
        "related_table",
        "item",
        ["item_id"],
        ["id"]
    )
```

### Scenario 3: Add Enum Column

```python
def upgrade():
    # Create enum type
    status_enum = sa.Enum("draft", "published", "archived", name="item_status")
    status_enum.create(op.get_bind())
    
    # Add column with enum type
    op.add_column(
        "item",
        sa.Column("status", status_enum, nullable=False, server_default="draft")
    )


def downgrade():
    op.drop_column("item", "status")
    
    # Drop enum type
    sa.Enum(name="item_status").drop(op.get_bind())
```

### Scenario 4: Split Column into Multiple Columns

```python
def upgrade():
    # Add new columns
    op.add_column("user", sa.Column("first_name", sa.String(100), nullable=True))
    op.add_column("user", sa.Column("last_name", sa.String(100), nullable=True))
    
    # Migrate data
    connection = op.get_bind()
    connection.execute("""
        UPDATE user
        SET first_name = split_part(full_name, ' ', 1),
            last_name = split_part(full_name, ' ', 2)
        WHERE full_name IS NOT NULL
    """)
    
    # Drop old column
    op.drop_column("user", "full_name")


def downgrade():
    op.add_column("user", sa.Column("full_name", sa.String(255), nullable=True))
    
    connection = op.get_bind()
    connection.execute("""
        UPDATE user
        SET full_name = first_name || ' ' || last_name
        WHERE first_name IS NOT NULL OR last_name IS NOT NULL
    """)
    
    op.drop_column("user", "last_name")
    op.drop_column("user", "first_name")
```

## Troubleshooting

### Issue 1: Migration Conflicts

```bash
# Check current state
uv run alembic current

# View history
uv run alembic history

# If heads are out of sync, merge them
uv run alembic merge -m "merge_heads" head1 head2
```

### Issue 2: Failed Migration

```bash
# Check current version
uv run alembic current

# Manually fix database if needed
# Then stamp the database to specific revision
uv run alembic stamp <revision_id>

# Or downgrade and retry
uv run alembic downgrade -1
uv run alembic upgrade head
```

### Issue 3: Autogenerate Misses Changes

```python
# In app/alembic/env.py, configure compare settings
context.configure(
    connection=connection,
    target_metadata=target_metadata,
    compare_type=True,  # Detect column type changes
    compare_server_default=True,  # Detect default value changes
)
```

### Issue 4: Database Out of Sync

```bash
# Generate SQL to see what would be applied
uv run alembic upgrade head --sql

# If safe, stamp to current model state
uv run alembic stamp head

# Or create migration from current state
uv run alembic revision --autogenerate -m "sync_database"
```

## Production Migration Strategy

### Pre-Deployment Checklist

- [ ] Test migration on local database
- [ ] Test migration on staging database
- [ ] Review migration for data loss risks
- [ ] Backup production database
- [ ] Plan rollback strategy
- [ ] Test downgrade migration
- [ ] Verify application compatibility
- [ ] Schedule maintenance window if needed

### Deployment Steps

```bash
# 1. Backup database
pg_dump -h localhost -U user -d dbname > backup_$(date +%Y%m%d_%H%M%S).sql

# 2. Apply migration
cd backend
uv run alembic upgrade head

# 3. Verify migration
uv run alembic current

# 4. Test application
uv run pytest

# 5. If issues, rollback
uv run alembic downgrade -1
```

### Zero-Downtime Migrations

```python
# Phase 1: Add new column (nullable)
def upgrade():
    op.add_column("item", sa.Column("new_field", sa.String(100), nullable=True))

# Deploy application that writes to both old and new fields

# Phase 2: Backfill data
def upgrade():
    connection = op.get_bind()
    connection.execute("UPDATE item SET new_field = old_field WHERE new_field IS NULL")

# Phase 3: Make new field non-nullable
def upgrade():
    op.alter_column("item", "new_field", nullable=False)

# Deploy application that only uses new field

# Phase 4: Drop old column
def upgrade():
    op.drop_column("item", "old_field")
```

## Monitoring and Logging

### Track Migration Status

```python
# In app/alembic/env.py
import logging

logger = logging.getLogger("alembic.runtime.migration")

def run_migrations_online():
    logger.info("Starting migration")
    # ... migration code
    logger.info("Migration completed successfully")
```

### Migration Audit Table

```python
def upgrade():
    # Create audit table for tracking migrations
    op.create_table(
        "migration_audit",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("revision", sa.String(50), nullable=False),
        sa.Column("applied_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("applied_by", sa.String(100), nullable=True),
        sa.Column("duration_seconds", sa.Integer(), nullable=True)
    )
```

## Checklist for New Migration

- [ ] Update models in `app/models.py`
- [ ] Generate migration: `uv run alembic revision --autogenerate -m "description"`
- [ ] Review generated migration file
- [ ] Test upgrade: `uv run alembic upgrade head`
- [ ] Test downgrade: `uv run alembic downgrade -1`
- [ ] Test upgrade again: `uv run alembic upgrade head`
- [ ] Run application tests: `uv run pytest`
- [ ] Commit migration file to version control
- [ ] Document any manual steps required
- [ ] Plan deployment strategy

## Best Practices Summary

1. **Always review auto-generated migrations** - Don't blindly trust autogenerate
2. **Test both upgrade and downgrade** - Ensure reversibility
3. **Use descriptive migration messages** - Make history readable
4. **Handle nullable columns carefully** - Avoid data loss
5. **Add indexes for foreign keys** - Improve query performance
6. **Use CASCADE delete wisely** - Understand data relationships
7. **Backup before production migrations** - Safety first
8. **Keep migrations small and focused** - Easier to debug
9. **Document complex migrations** - Help future maintainers
10. **Test on staging first** - Catch issues early

## Reference Commands

```bash
# Generate migration
uv run alembic revision --autogenerate -m "message"

# Apply migrations
uv run alembic upgrade head

# Rollback one migration
uv run alembic downgrade -1

# Check current version
uv run alembic current

# View history
uv run alembic history --verbose

# Generate SQL without executing
uv run alembic upgrade head --sql

# Stamp database to specific version
uv run alembic stamp <revision_id>

# Show current diff
uv run alembic check
```

---

**Version**: 1.0.0  
**Last Updated**: 2026-05-15  
**Codebase**: Alembic + SQLModel + PostgreSQL + FastAPI  
**Author**: Bob (AI Assistant)