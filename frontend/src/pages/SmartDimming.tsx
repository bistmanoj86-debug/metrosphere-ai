import MetroSphereModulePage from '@/components/MetroSphereModulePage'

export default function SmartDimming() {
  return (
    <MetroSphereModulePage
      title="Smart Dimming"
      subtitle="Smart Dimming balances demand, grid stability, storage health, and AI optimization across the smart energy network."
      module="Energy OS"
      theme="amber"
      variant="grid"
      actions={[{"label":"Optimize Brightness","href":"/smart-dimming"},{"label":"Eco Lighting","href":"/eco-mode"},{"label":"Emergency Brightness","href":"/emergency-brightness"}]}
    />
  )
}
