import MetroSphereModulePage from '@/components/MetroSphereModulePage'

export default function PublicAlert() {
  return (
    <MetroSphereModulePage
      title="Public Alert"
      subtitle="Public Alert unifies live incident signals, responder readiness, public alerts, and autonomous escalation workflows."
      module="Emergency OS"
      theme="red"
      variant="response"
      actions={[{"label":"Alerts Center","href":"/alerts"},{"label":"Public Alerts","href":"/public-alerts"},{"label":"Command Center","href":"/command-center"}]}
    />
  )
}
