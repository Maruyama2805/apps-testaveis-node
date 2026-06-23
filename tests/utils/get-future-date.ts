import { setYear, parseISO} from 'date-fns'

/*
    Receives "2022-12-01" and returns a date in the next year
*/

export function getFutureDate(date: string) {
    return setYear(parseISO(date), new Date().getFullYear() + 1)
}