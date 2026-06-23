import { Appointment } from "../entities/appointments";

export interface AppointmentRepository {
    create(appointment: Appointment): Promise<void>;

    findOverlappingAppointment(startsAt: Date, endsAt: Date): Promise<Appointment | null>;
}