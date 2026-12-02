import React from 'react'
import ReactPagination from 'react-responsive-pagination'
import { useSelector, useDispatch } from 'react-redux'
import { setPage } from '../../redux/slices/sortSlice'

import styles from './styles.module.scss'

function Pagination() {
    const dispatch = useDispatch()
    const page = useSelector(state => state.sort.page)
    const totalCars = useSelector(state => state.cars.totalCars)
    const carsLimit = useSelector(state => state.sort.carsLimit)
    const totalPages = Math.max(1, Math.ceil(totalCars / carsLimit))

    const handleChange = (currentPage) => {
        dispatch(setPage(currentPage))
    }
    return (
        <ReactPagination
            className={`${styles.root} pagination`}
            current={page}
            total={totalPages}
            onPageChange={(currentPage) => handleChange(currentPage)}
            previousLabel={'←'}
            nextLabel={'→'}
        />
    )
}

export default React.memo(Pagination)