import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

import { useCallback, useState } from 'react'

function App() {
  const queryClient = useQueryClient()
  const [info] = useState({name: 'Kelvin', id: 123, address: 'karuri'})
  const getData = async () => {
      const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
      return response?.data
  }
  const handleSubmission = async (info) => {
     await axios.post('https://jsonplaceholder.typicode.com/todos', info)
     return info
  }
  const transformToUpperCase = useCallback((data)=>{
     return data.map((postss) => ({title: postss.title.toUpperCase()}))
  }, [])
  const {data, error, isLoading} = useQuery({
    queryKey: ['posts'], 
    queryFn: () => getData(),
    select: transformToUpperCase,
  })
  const { mutate, isError} = useMutation({mutationFn: handleSubmission,
   onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['posts'], exact: true})
   }
 
  }
  )

  if(isError) return <p>error: {error.message}</p>
  if(isLoading) return <p>Loading data...</p>
  if(error) return <p>error: {error.message}</p>

  return (
    /* Practicing UseQuery */
    <div>
      <button onClick={() => mutate(info)}> send</button>
        {
          data?.map((post, index) => <p key={index}>{post.title}</p>)
        }
    </div>
  )
}

export default App