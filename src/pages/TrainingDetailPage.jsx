import { useParams } from 'react-router-dom'

function TrainingDetailPage() {
  const { programId } = useParams()
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-primary">Antrenman Detay</h1>
      <p className="text-textsub">programId: {programId}</p>
    </div>
  )
}

export default TrainingDetailPage
