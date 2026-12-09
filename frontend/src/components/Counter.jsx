
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function Counter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('Count:', count)
  }, [count])

  return (
    <Card className="w-64 m-4">
      <CardHeader>
        <CardTitle>Counter App</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="mb-4 text-2xl font-bold">{count}</p>
        <Button onClick={() => setCount(count + 1)}>Increment</Button>
        <Button className="ml-2" onClick={() => setCount(count - 1)}>Decrement  </Button>
      </CardContent>
    </Card>
  )
}

export default Counter
