import { Appointment } from "../entities/appointments";
import { AppointmentRepository } from "../repositories/appointment-repository";

interface CreateAppointmentRequest {
    customer: string;
    startsAt: Date;
    endsAt: Date;
}

type CreateAppointmentResponse = Appointment;

export class CreateAppointment {
    constructor(
        private appointmentsRepository: AppointmentRepository
    ) {} 

    async execute({ 
        customer, 
        startsAt, 
        endsAt 
    }: CreateAppointmentRequest): Promise<CreateAppointmentResponse> {
        const overlappingAppointment = await this.appointmentsRepository.findOverlappingAppointment(
            startsAt,
            endsAt
        );
        if (overlappingAppointment) {
            throw new Error('There is an overlapping appointment at this time');
        }

        const appointment = new Appointment({ customer, startsAt, endsAt });
        await this.appointmentsRepository.create(appointment);
        return appointment;
    }
}