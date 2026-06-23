import { areIntervalsOverlapping } from "date-fns";
import { Appointment } from "../../entities/appointments";
import { AppointmentRepository } from "../appointment-repository";

export class InMemoryAppointmentsRepository implements AppointmentRepository {
    public items: Appointment[] = [];

    async create(appointment: Appointment): Promise<void> {
        // Implementation for creating an appointment in memory
        this.items.push(appointment);
    }

    async findOverlappingAppointment(startsAt: Date, endsAt: Date): Promise<Appointment | null> {
        // Implementation for finding overlapping appointments in memory
        const overlappingAppointment = this.items.find(appointment => {
            return areIntervalsOverlapping(
                {start: startsAt, end: endsAt},
                {start: appointment.startsAt, end: appointment.endsAt},
                {inclusive: true}
            );
        });

        if (!overlappingAppointment) {
            return null;
        }

        return overlappingAppointment;
    }
}