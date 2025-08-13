import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'
import type { RootState } from '../../store/store'

export interface Country {
  name: string
  region: string
  flag: string
}

interface CountriesState {
  list: Country[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: CountriesState = {
  list: [],
  status: 'idle',
  error: null
}

export const fetchCountries = createAsyncThunk<Country[]>('countries/fetch', async () => {
  const res = await axios.get<Country[]>('https://restcountries.com/v2/all?fields=name,region,flag')
  return res.data
})

const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => { state.status = 'loading' })
      .addCase(fetchCountries.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload })
      .addCase(fetchCountries.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message || null })
  }
})

export default countriesSlice.reducer
export const selectCountries = (state: RootState) => state.countries