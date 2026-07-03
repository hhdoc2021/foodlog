import { Button } from '@/components/ui/button'

export function SettingsPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold">Settings</h1>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground">앱 정보</h2>
        <div className="mt-2 rounded-lg border border-border p-3">
          <p className="text-sm font-medium">Food Log</p>
          <p className="mt-1 text-xs text-muted-foreground">
            하루 식단·음료·물 섭취를 빠르게 기록하는 개인용 기록 앱입니다.
          </p>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground">단위</h2>
        <div className="mt-2 flex items-center justify-between rounded-lg border border-border p-3">
          <span className="text-sm">물 섭취량 단위</span>
          <span className="text-sm text-muted-foreground">ml</span>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold text-muted-foreground">계정</h2>
        <div className="mt-2 flex items-center justify-between rounded-lg border border-border p-3">
          <div>
            <p className="text-sm">로그인 없이 사용 중</p>
            <p className="mt-1 text-xs text-muted-foreground">
              로그인 기능은 아직 준비 중입니다.
            </p>
          </div>
          <Button variant="outline" size="sm" disabled>
            로그인 (준비 중)
          </Button>
        </div>
      </section>
    </div>
  )
}
