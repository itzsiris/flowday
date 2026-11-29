import authStore from '@/entities/auth/authStore'

const UserInfo = () => {
  const session = authStore(state => state.session)
  const userName = session?.user?.user_metadata?.name || 'User'
  const userEmail = session?.user?.email
  return (
    <div className='flex items-center gap-2'>
      <div className='flex flex-col'>
        <span className='text-sm text-foreground self-end font-bold'>{userName}</span>
        <span className='text-xs text-muted'>{userEmail}</span>
      </div>
      <div>
        <span className='bg-linear-to-br from-accent to-accent-secondary p-1 text-foreground rounded-md w-8 h-8 flex items-center justify-center font-bold'>
          {userName.charAt(0).toUpperCase()}
        </span>
      </div>
    </div>
  )
}

export default UserInfo
