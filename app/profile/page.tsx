import { Header } from "@/components/layout/header"
import { UserProfile } from "@/components/user/user-profile"

export default function ProfilePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <UserProfile />
      </main>
    </div>
  )
}
