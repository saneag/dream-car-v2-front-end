import React from 'react'
import { useNavigate } from 'react-router-dom'
import qs from 'qs'
import { toast } from 'react-toastify'
import { useSelector, useDispatch } from 'react-redux'
import { Cars, Modal, Pagination, Search, Sort, Skeleton } from '../components/index.js'
import { fetchCars } from '../redux/slices/carsSlice'
import { setCarsLimit, setPage, setFilter } from '../redux/slices/sortSlice'

const COLUMN_STEP = 320
const ROW_STEP = 240

function Home() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const isMounted = React.useRef(false)
    const { cars, status, error } = useSelector(state => state.cars)
    const { sortBy, sortOrder, page, carsLimit, search } = useSelector(state => state.sort)
    const selectedCar = useSelector(state => state.showModalCar.selectedCar)

    React.useEffect(() => {
        if (window.location.search) {
            const params = qs.parse(window.location.search.substring(1))
            dispatch(setFilter({
                ...params,
                search: params.search || ''
            }))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    React.useEffect(() => {
        if (isMounted.current) {
            const queryString = qs.stringify({
                page, carsLimit, sortBy, sortOrder, search
            })
            navigate(`?${queryString}`)
        }
        isMounted.current = true
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, carsLimit, sortBy, sortOrder, search])

    const galleryRef = React.useRef(null)
    const measuredLimit = React.useRef(null)
    const [fitted, setFitted] = React.useState(false)

    React.useEffect(() => {
        if (!fitted) return
        dispatch(fetchCars({ page, carsLimit, sortBy, sortOrder, search }))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fitted, page, carsLimit, search, sortBy, sortOrder])

    React.useEffect(() => {
        if (status === 'error') toast.error(error, { toastId: 'cars-error' })
    }, [status, error])

    React.useEffect(() => {
        dispatch(setPage(1))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search])

    React.useEffect(() => {
        const gallery = galleryRef.current
        const fit = () => {
            const columns = Math.max(1, Math.floor((gallery.clientWidth + 20) / COLUMN_STEP))
            const rows = Math.max(1, Math.floor((gallery.clientHeight + 20) / ROW_STEP))
            const limit = columns * rows
            if (limit === measuredLimit.current) return
            if (measuredLimit.current !== null) dispatch(setPage(1))
            measuredLimit.current = limit
            dispatch(setCarsLimit(limit))
            setFitted(true)
        }
        fit()
        const observer = new ResizeObserver(fit)
        observer.observe(gallery)
        return () => observer.disconnect()
    }, [dispatch])

    return (
        <main className='home'>
            <div className='top_options'>
                <Search />
                <Sort />
            </div>
            <div className="cars_gallery" ref={galleryRef}>
                {
                    status === 'error' ? null :
                        status === 'loading' ? [...Array(carsLimit)].map((_, index) => <Skeleton key={index} />) :
                            cars.map(car => <Cars key={car.brand + car.model + car.price} {...car} />)
                }
            </div>
            {selectedCar && <Modal />}
            <Pagination />
        </main>
    )
}

export default Home