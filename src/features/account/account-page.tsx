import { redirect } from 'next/navigation'
import { getSession } from '@/shared/auth/server'
import { AuthForm } from './auth-form'
import { returnPath } from './return-path'

export async function AccountPage({ next, register = false }: { next: unknown; register?: boolean }) {
    const destination = returnPath(next)
    if (await getSession()) redirect(destination)

    return (
        <div className='grid min-h-[67vh] place-items-center py-11'>
            <AuthForm register={register} next={destination} />
        </div>
    )
}
