import {test, expect} from 'vitest'
import { getFutureDate } from './get-future-date'

test('getFutureDate should return a date in the future', () => {
    const year = new Date().getFullYear() + 1
    
    expect(getFutureDate('2022-12-01').getFullYear()).toEqual(year)
})