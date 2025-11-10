import { KarigorIconOnly } from '../icons'

export default function AdminLogo() {
  return (
    <div className="admin-logo-container">
      <KarigorIconOnly width={32} height={32} className="admin-logo-icon" />
      <span className="admin-logo-text">Karigor AI Labs</span>
    </div>
  )
}
