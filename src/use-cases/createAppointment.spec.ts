import {describe, expect, it} from 'vitest';
import { CreateAppointment } from './createAppointment';
import { Appointment } from '../entities/appointments';
import { getFutureDate } from '../../tests/utils/get-future-date';
import { InMemoryAppointmentsRepository } from '../repositories/inMemory/in-memory-appointments-repository';

describe('CreateAppointment', () => {
    it('should be able to create an appointment', () => {
        const appointmentsRepository = new InMemoryAppointmentsRepository();
        const createAppointment = new CreateAppointment(appointmentsRepository);

        expect(createAppointment.execute({
            customer: 'John Doe',
            startsAt: new Date('2024-06-01T10:00:00'),
            endsAt: getFutureDate('2024-06-01T11:00:00'),
        })).resolves.toBeInstanceOf(Appointment);
    })

    it('should not be able to create an appointment with overlapping dates', async () => {
        const startsAt = getFutureDate('2024-06-01T10:00:00');
        const endsAt = getFutureDate('2024-06-01T11:00:00');

        const appointmentsRepository = new InMemoryAppointmentsRepository();
        const createAppointment = new CreateAppointment(appointmentsRepository);

        await createAppointment.execute({
            customer: 'John Doe',
            startsAt,
            endsAt,
        });

        expect(createAppointment.execute({
            customer: 'Jane Doe',
            startsAt: getFutureDate('2024-06-01T10:30:00'),
            endsAt,
        })).rejects.toBeInstanceOf(Error);
    })
})