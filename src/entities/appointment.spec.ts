import { expect, test } from "vitest";
import { Appointment } from "./appointments";
import { getFutureDate } from "../../tests/utils/get-future-date";

test('create an appointment', () => {
    const startsAt = new Date();
    const endsAt = getFutureDate(new Date().toISOString());

    const appointment = new Appointment({
        customer: 'Jonh Doe',
        startsAt,
        endsAt,
    });

    expect(appointment).toBeInstanceOf(Appointment);
    expect(appointment.customer).toEqual('Jonh Doe');
})

test('cannot create an appointment with end date before start date', () => {
    const startsAt = getFutureDate(new Date().toISOString());
    const endsAt = new Date();

    expect( () => {
        return new Appointment({
        customer: 'Jonh Doe',
        startsAt,
        endsAt,
    });
    }).toThrow()
})