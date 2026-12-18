import { AccountPage } from '@/features/account/account-page'

export const metadata = { title: 'Sign in' }

export default async function SignIn({ searchParams }: PageProps<'/sign-in'>) {
    return <AccountPage next={(await searchParams).next} />
}
