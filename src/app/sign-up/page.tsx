import { AccountPage } from '@/features/account/account-page'

export const metadata = { title: 'Create account' }

export default async function SignUp({ searchParams }: PageProps<'/sign-up'>) {
    return <AccountPage register next={(await searchParams).next} />
}
