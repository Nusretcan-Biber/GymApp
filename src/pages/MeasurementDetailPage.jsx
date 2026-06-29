import { useParams } from 'react-router-dom'

function MeasurementDetailPage() {
  const { measurementId } = useParams()
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold text-primary">Ölçüm Detay</h1>
      <p className="text-textsub">measurementId: {measurementId}</p>
    </div>
  )
}

export default MeasurementDetailPage
