interface StatusMessageProps {
  type: 'loading' | 'error'
  message: string
}

function StatusMessage({ type, message }: StatusMessageProps) {
  if (type === 'loading') {
    return <p role="status">{message}</p>
  }

  return (
    <p role="alert" className="message-error">
      {message}
    </p>
  )
}

export default StatusMessage