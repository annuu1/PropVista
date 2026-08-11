## 2024-08-11 - Add Loading States to Destructive Actions
**Learning:** In the admin/dashboard panels, destructive actions like "Delete Property" previously lacked immediate visual feedback (loading state) and keyboard focus styles. This led to potential user confusion about whether the action was processing and poor accessibility for keyboard users.
**Action:** Always include loading indicators and disable destructive action buttons while async requests are in flight. Ensure these buttons have clear `focus-visible` ring styling for keyboard navigation and an `aria-label` where appropriate.
