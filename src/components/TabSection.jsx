import Button from "./Button"

export default function TabSection({active, onChenge}) {
  return (
    <section style={{ marginBottom : '1rem' }}>
      <Button isActive={active ==='main'} onClick={() => onChenge('main')} >Головна</Button>
      <Button isActive={active ==='feedback'} onClick={() => onChenge('feedback')}>Звязок</Button>
    </section>
  )
}