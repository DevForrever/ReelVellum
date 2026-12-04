import { redirect } from 'next/navigation'
import { AuthForm } from '@/features/account/auth-form'
import { returnPath } from '@/features/account/return-path'
import { getSession } from '@/shared/auth/server'
export const metadata = { title: 'Create account' }
export default async function Account({ searchParams }: PageProps<'/sign-up'>) {
    const next = returnPath((await searchParams).next)
    if (await getSession()) redirect(next)
    return (
        <div className='grid min-h-[67vh] place-items-center py-[45px]'>
            <AuthForm register={true} next={next} />
        </div>
    )
}
