import UserTable from '../components/UserTable'
import { useQueryParamInt } from '../hooks/useQueryParam'
export default function Home() {
  const [page, setPage] = useQueryParamInt('page', 1)
  return <UserTable page={page} onPageChange={setPage} />
}
