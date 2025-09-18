// Utility className merger for NativeWind/class-variance-authority
// Keep it minimal to avoid adding extra deps in the monorepo package.
// Usage: cn('px-2', condition && 'bg-red-500') => 'px-2 bg-red-500'
export function cn(
  ...inputs: Array<string | undefined | null | false>
): string {
  return inputs.filter(Boolean).join(' ');
}
