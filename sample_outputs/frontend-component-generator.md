# Frontend Component Generator Skill

## Overview
This skill enables the generation of React/TypeScript frontend components following the patterns and best practices established in the full-stack-fastapi-template project. It focuses on creating consistent, type-safe, and well-structured components using modern React patterns.

## Technology Stack
- **Framework**: React 18+ with TypeScript
- **Form Management**: React Hook Form with Zod validation
- **State Management**: TanStack Query (React Query)
- **UI Components**: Radix UI primitives with shadcn/ui
- **Styling**: Tailwind CSS with class-variance-authority
- **Icons**: Lucide React
- **Routing**: TanStack Router

## Component Patterns

### 1. Form Dialog Components (Add/Edit)

**Pattern**: Modal dialog with form for creating or editing entities

**Key Features**:
- Zod schema validation
- React Hook Form integration
- TanStack Query mutations
- Dialog state management
- Toast notifications
- Optimistic updates via query invalidation

**Structure**:
```typescript
// Imports
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Plus/Pencil } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

// Schema definition
const formSchema = z.object({
  field1: z.string().min(1, { message: "Field is required" }),
  field2: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

// Component
const ComponentName = ({ props }) => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: { /* ... */ },
  })

  const mutation = useMutation({
    mutationFn: (data) => Service.method({ requestBody: data }),
    onSuccess: () => {
      showSuccessToast("Success message")
      form.reset()
      setIsOpen(false)
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["key"] })
    },
  })

  const onSubmit = (data: FormData) => {
    mutation.mutate(data)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* Dialog trigger and content */}
    </Dialog>
  )
}
```

### 2. UI Component Patterns

**Button Component**:
- Uses class-variance-authority for variant management
- Supports asChild pattern with Radix Slot
- Includes size and variant props
- Focus-visible states with ring styling
- Icon support with automatic sizing

**Form Components**:
- FormField wrapper with Controller
- FormItem for layout structure
- FormLabel with error state styling
- FormControl for input wrapping
- FormMessage for validation errors
- Context-based field state management

### 3. Data Table Components

**Pattern**: Server-side paginated tables with actions

**Key Features**:
- Column definitions with TanStack Table
- Action menus with dropdown
- Inline editing/deletion
- Pagination controls
- Loading states
- Empty states

### 4. Delete Confirmation Components

**Pattern**: Alert dialog for destructive actions

**Structure**:
```typescript
const DeleteComponent = ({ item, onSuccess }) => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const mutation = useMutation({
    mutationFn: () => Service.deleteMethod({ id: item.id }),
    onSuccess: () => {
      showSuccessToast("Deleted successfully")
      setIsOpen(false)
      onSuccess()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["key"] })
    },
  })

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      {/* Alert dialog content */}
    </AlertDialog>
  )
}
```

## Code Generation Guidelines

### File Organization
```
src/
├── components/
│   ├── [Feature]/
│   │   ├── Add[Entity].tsx
│   │   ├── Edit[Entity].tsx
│   │   ├── Delete[Entity].tsx
│   │   ├── columns.tsx
│   │   └── [Entity]ActionsMenu.tsx
│   └── ui/
│       └── [component].tsx
├── hooks/
│   ├── useAuth.ts
│   ├── useCustomToast.ts
│   └── use[Feature].ts
└── routes/
    └── _layout/
        └── [feature].tsx
```

### Naming Conventions
- **Components**: PascalCase (e.g., `AddItem`, `EditUser`)
- **Files**: PascalCase for components, camelCase for utilities
- **Props Interfaces**: `[ComponentName]Props`
- **Form Data Types**: `FormData` (inferred from Zod schema)
- **API Types**: Import from generated client (e.g., `ItemCreate`, `UserPublic`)

### Import Order
1. External libraries (React, third-party)
2. API client imports
3. UI component imports
4. Hook imports
5. Utility imports

### Form Validation Patterns

**Required Fields**:
```typescript
field: z.string().min(1, { message: "Field is required" })
```

**Email Validation**:
```typescript
email: z.email({ message: "Invalid email address" })
```

**Password Validation**:
```typescript
password: z
  .string()
  .min(1, { message: "Password is required" })
  .min(8, { message: "Password must be at least 8 characters" })
```

**Confirm Password**:
```typescript
.refine((data) => data.password === data.confirm_password, {
  message: "The passwords don't match",
  path: ["confirm_password"],
})
```

**Optional Fields**:
```typescript
field: z.string().optional()
```

### Dialog Patterns

**Standard Dialog Structure**:
```tsx
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button>
      <Icon className="mr-2" />
      Action Text
    </Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description</DialogDescription>
    </DialogHeader>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-4 py-4">
          {/* Form fields */}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={mutation.isPending}>
              Cancel
            </Button>
          </DialogClose>
          <LoadingButton type="submit" loading={mutation.isPending}>
            Save
          </LoadingButton>
        </DialogFooter>
      </form>
    </Form>
  </DialogContent>
</Dialog>
```

### Form Field Pattern
```tsx
<FormField
  control={form.control}
  name="fieldName"
  render={({ field }) => (
    <FormItem>
      <FormLabel>
        Label {required && <span className="text-destructive">*</span>}
      </FormLabel>
      <FormControl>
        <Input
          placeholder="Placeholder"
          type="text"
          {...field}
          required={required}
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

### Checkbox Field Pattern
```tsx
<FormField
  control={form.control}
  name="booleanField"
  render={({ field }) => (
    <FormItem className="flex items-center gap-3 space-y-0">
      <FormControl>
        <Checkbox
          checked={field.value}
          onCheckedChange={field.onChange}
        />
      </FormControl>
      <FormLabel className="font-normal">Label text?</FormLabel>
    </FormItem>
  )}
/>
```

## State Management Patterns

### Query Keys
- Use descriptive array keys: `["items"]`, `["users"]`, `["user", userId]`
- Invalidate queries after mutations for automatic refetch

### Mutation Lifecycle
```typescript
const mutation = useMutation({
  mutationFn: (data) => Service.method({ requestBody: data }),
  onSuccess: () => {
    // Show success toast
    // Reset form
    // Close dialog
  },
  onError: handleError.bind(showErrorToast),
  onSettled: () => {
    // Invalidate queries
  },
})
```

## Styling Guidelines

### Tailwind Classes
- Use semantic color tokens: `primary`, `destructive`, `muted-foreground`
- Responsive prefixes: `sm:`, `md:`, `lg:`
- Dark mode: `dark:` prefix
- State variants: `hover:`, `focus-visible:`, `disabled:`

### Common Patterns
- Spacing: `gap-4`, `py-4`, `px-4`, `my-4`
- Borders: `border`, `rounded-md`
- Shadows: `shadow-xs`, `shadow-sm`
- Transitions: `transition-all`

## Error Handling

### Standard Error Handler
```typescript
import { handleError } from "@/utils"

// In mutation
onError: handleError.bind(showErrorToast)
```

### Custom Error Messages
```typescript
onError: (error) => {
  if (error.status === 404) {
    showErrorToast("Item not found")
  } else {
    handleError.call(showErrorToast, error)
  }
}
```

## Accessibility

### Required Practices
- Use semantic HTML elements
- Include ARIA labels where needed
- Ensure keyboard navigation works
- Provide focus-visible states
- Use proper heading hierarchy
- Include descriptive button text
- Mark required fields visually and programmatically

### Focus Management
- Dialog components auto-focus first input
- Trap focus within modals
- Return focus on close
- Use `focus-visible:ring` for keyboard navigation

## Testing Considerations

### Component Testing
- Test form validation
- Test mutation success/error states
- Test dialog open/close behavior
- Test accessibility features
- Mock API calls with MSW

### E2E Testing (Playwright)
- Test complete user flows
- Test form submissions
- Test error scenarios
- Test navigation

## Best Practices

1. **Type Safety**: Always use TypeScript with strict mode
2. **Validation**: Use Zod schemas for runtime validation
3. **Error Handling**: Implement consistent error handling patterns
4. **Loading States**: Show loading indicators during async operations
5. **Optimistic Updates**: Invalidate queries for automatic UI updates
6. **Accessibility**: Follow WCAG guidelines
7. **Code Reuse**: Extract common patterns into reusable components
8. **Performance**: Use React.memo for expensive components
9. **Testing**: Write tests for critical user flows
10. **Documentation**: Add JSDoc comments for complex logic

## Common Component Templates

### Add Entity Component Template
```typescript
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Plus } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { type EntityCreate, EntitiesService } from "@/client"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { LoadingButton } from "@/components/ui/loading-button"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

const formSchema = z.object({
  // Define your schema here
})

type FormData = z.infer<typeof formSchema>

const AddEntity = () => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      // Define defaults
    },
  })

  const mutation = useMutation({
    mutationFn: (data: EntityCreate) =>
      EntitiesService.createEntity({ requestBody: data }),
    onSuccess: () => {
      showSuccessToast("Entity created successfully")
      form.reset()
      setIsOpen(false)
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["entities"] })
    },
  })

  const onSubmit = (data: FormData) => {
    mutation.mutate(data)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="my-4">
          <Plus className="mr-2" />
          Add Entity
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Entity</DialogTitle>
          <DialogDescription>
            Fill in the details to add a new entity.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid gap-4 py-4">
              {/* Add form fields here */}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" disabled={mutation.isPending}>
                  Cancel
                </Button>
              </DialogClose>
              <LoadingButton type="submit" loading={mutation.isPending}>
                Save
              </LoadingButton>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default AddEntity
```

### Edit Entity Component Template
```typescript
// Similar structure to Add, but with:
// - Props interface for receiving entity data
// - Default values populated from entity
// - Update mutation instead of create
// - Pencil icon instead of Plus
// - DropdownMenuItem trigger instead of Button (if used in action menu)
```

### Delete Entity Component Template
```typescript
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Trash2 } from "lucide-react"
import { useState } from "react"

import { type EntityPublic, EntitiesService } from "@/client"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import useCustomToast from "@/hooks/useCustomToast"
import { handleError } from "@/utils"

interface DeleteEntityProps {
  entity: EntityPublic
  onSuccess: () => void
}

const DeleteEntity = ({ entity, onSuccess }: DeleteEntityProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const queryClient = useQueryClient()
  const { showSuccessToast, showErrorToast } = useCustomToast()

  const mutation = useMutation({
    mutationFn: () => EntitiesService.deleteEntity({ id: entity.id }),
    onSuccess: () => {
      showSuccessToast("Entity deleted successfully")
      setIsOpen(false)
      onSuccess()
    },
    onError: handleError.bind(showErrorToast),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["entities"] })
    },
  })

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuItem
        onSelect={(e) => e.preventDefault()}
        onClick={() => setIsOpen(true)}
        className="text-destructive focus:text-destructive"
      >
        <Trash2 />
        Delete Entity
      </DropdownMenuItem>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the entity.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => mutation.mutate()}
            disabled={mutation.isPending}
            className="bg-destructive hover:bg-destructive/90"
          >
            {mutation.isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteEntity
```

## Integration with Backend

### API Client
- Generated from OpenAPI spec using `openapi-ts`
- Located in `src/client/`
- Provides type-safe service methods
- Automatically handles authentication

### Service Usage
```typescript
import { ItemsService, type ItemCreate, type ItemPublic } from "@/client"

// Create
ItemsService.createItem({ requestBody: data })

// Read
ItemsService.readItems({ skip: 0, limit: 100 })

// Update
ItemsService.updateItem({ id: itemId, requestBody: data })

// Delete
ItemsService.deleteItem({ id: itemId })
```

## Conclusion

This skill provides a comprehensive guide for generating consistent, maintainable, and accessible React components following the patterns established in the full-stack-fastapi-template project. Use these patterns as a foundation and adapt them to specific requirements while maintaining consistency across the codebase.