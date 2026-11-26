import StudentCard from '../components/StudentCard'

function DashBoard() {
  return (
    <div className="flex-1 bg-gray-100 p-6">
      <h2 className="mb-5 text-2xl font-bold">Dashboard</h2>
        <div className="grid grid-rows-3 gap-4">
          <StudentCard
          Name="Dexter"
          RRollNo="12345" />
          <StudentCard
          Name="Harry"
          RRollNo="12346" />
        </div>
    </div>
  )
}
export default DashBoard
