import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCountries, selectCountries } from '../features/countries/countriesSlice'
import { Row, Col, Spinner } from 'react-bootstrap'
import type { AppDispatch } from '../store/store'
import fb from '../assets/images/fb.png' 
import x from '../assets/images/x.png' 
import linkedIn from '../assets/images/linkedin.png'
import youTube from '../assets/images/youtube.png'
import rightMenu from '../assets/images/rightmenu.png'
import close from '../assets/images/close.png'
import FlagSlider from '../components/FlagSlider'

const PAGE_SIZE = 12

export default function Home() {
  const dispatch = useDispatch<AppDispatch>()
  const { list, status, error } = useSelector(selectCountries)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [filter, setFilter] = useState('All')
  const [selectedRegion, setSelectedRegion] = useState(0)
  const [showRegionsMob, setShowRegionsMob] = useState(false)

  useEffect(() => { 
    if(status === 'idle') dispatch(fetchCountries()) 
  },[dispatch,status])

  const regions = useMemo(() => {
    const set = new Set(list.map(c => c.region || 'Other'))
    return ['All', ...Array.from(set).filter(Boolean)]
  },[list])

  const filtered = useMemo(() => list.filter(c => filter === 'All' ? true : (c.region || 'Other') === filter ), [list,filter])
  const banner = useMemo(()=> list.filter(c => c.name === 'India'),[list])
  const visible = filtered.slice(0, visibleCount)

  return (
    <div className="py-4 container">
      <div className="mb-3 d-flex justify-content-between">
        <div className='mt-2'><h4 style={{ fontWeight : 700}}>Countries</h4></div>
          <div className='d-none d-md-block text-end'>
              {regions.map((r, e) => (
                <button 
                  key={r} 
                  className={`rounded-0 ps-0 pe-2 ms-2 filter-button ${selectedRegion === e ? 'highlight-filter border-2':''}`} 
                  onClick={() => { 
                    setFilter(r);
                    setVisibleCount(PAGE_SIZE);
                    setSelectedRegion(e);
                  }}>{r}</button>
              ))}
          </div>
          {showRegionsMob && (<div className='d-flex flex-column d-md-none'>
            {regions.map((r, e) => (
              <button 
                key={r} 
                className={`rounded-0 ps-0 pe-2 ms-2 filter-button ${selectedRegion === e ? 'highlight-filter border-bottom border-white border-2':''}`} 
                onClick={() => { 
                  setFilter(r);
                  setVisibleCount(PAGE_SIZE); 
                  setSelectedRegion(e);
                }}>{r}</button>
            ))}
          </div>)}
          <div 
            className={`d-block d-md-none ${showRegionsMob? 'align-self-start' : 'align-self-center'} `} 
            onClick={()=> setShowRegionsMob(s => !s)}>
              { !showRegionsMob && <img src={rightMenu} />}
              { showRegionsMob && <img src={close} />}
            </div>
        </div>
        <div className="welcome-container d-none d-md-flex">
          <span className='align-self-start'></span>
          <h2 className='align-self-center'>WELCOME</h2>
          <span className='align-self-end'></span>
        </div>
        <div className="text-center d-block d-md-none">
          <hr className="m-0 opacity-100" style={{borderWidth: '3px'}}/>
          <h2 className="fw-bold my-3">WELCOME</h2>
          <hr className="m-0 opacity-100" style={{borderWidth: '3px'}}/>
        </div>
        <img className='d-md-none object-fit-cover image-border banner-image' src={banner[0]?.flag} />
        <FlagSlider data={list.length === 0 ? list : list.slice(1,5)} />

      {status === 'loading' && <div className="text-center"><Spinner animation="border" /></div>}
      {status === 'failed' && <div className="text-danger">{error}</div>}

      <Row>
        {visible.map(c=> (
          <Col key={c.name} sm={12} md={6} className="mb-3 ps-2 pe-2 ">
            <div className="solid-border p-3 d-flex align-items-start country-tile">
              <img src={c.flag} alt="flag" className='tile-image object-fit-fill' />
              <div>
                <div className='country-text mb-2'>{c.name}</div>
                <div className="continent-text">{c.region || 'Other'}</div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
      {visibleCount < filtered.length && (<div className='w-100 text-center mt-3'>
          <button className='text-center submit-button rounded-0' onClick={()=> setVisibleCount(v=> v + PAGE_SIZE)}>Load More</button>
        </div>)}
      <div className='d-flex social-icons'>
        <img src={fb} />
        <img src={x} />
        <img src={linkedIn} />
        <img src={youTube} />
      </div>

      <div className='footer-text w-100 text-center mb-3'>Example@email.com</div>
      <div className='footer-text w-100 text-center' style={{marginBottom: 110}}>Copyright © 2020 Name. All rights reserved.</div>

    </div>
  )
}