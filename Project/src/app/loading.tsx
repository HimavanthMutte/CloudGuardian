import { Logo } from '@/components/icons';

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div className="flex h-screen items-center justify-center">
        <Logo className="h-12 w-12 animate-pulse text-primary" />
    </div>
  )
}
