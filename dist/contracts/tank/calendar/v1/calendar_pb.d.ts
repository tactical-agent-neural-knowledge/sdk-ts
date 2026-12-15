import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/calendar/v1/calendar.proto.
 */
export declare const file_tank_calendar_v1_calendar: GenFile;
/**
 * @generated from message tank.calendar.v1.Recurrence
 */
export type Recurrence = Message<"tank.calendar.v1.Recurrence"> & {
    /**
     * @generated from field: tank.calendar.v1.Frequency frequency = 1;
     */
    frequency: Frequency;
    /**
     * every N units; 0 means 1
     *
     * @generated from field: int32 interval = 2;
     */
    interval: number;
    /**
     * last day it can start; unset repeats for up to two years
     *
     * @generated from field: google.protobuf.Timestamp until = 3;
     */
    until?: Timestamp;
};
/**
 * Describes the message tank.calendar.v1.Recurrence.
 * Use `create(RecurrenceSchema)` to create a new message.
 */
export declare const RecurrenceSchema: GenMessage<Recurrence>;
/**
 * @generated from message tank.calendar.v1.Attendee
 */
export type Attendee = Message<"tank.calendar.v1.Attendee"> & {
    /**
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * @generated from field: tank.calendar.v1.Response response = 2;
     */
    response: Response;
};
/**
 * Describes the message tank.calendar.v1.Attendee.
 * Use `create(AttendeeSchema)` to create a new message.
 */
export declare const AttendeeSchema: GenMessage<Attendee>;
/**
 * A guest outside the workspace, invited by email. Guests have no account: each gets a link
 * to the think tank (tank.thinktank.v1.GuestService) and waits in its lobby for the host.
 *
 * @generated from message tank.calendar.v1.Guest
 */
export type Guest = Message<"tank.calendar.v1.Guest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string email = 2;
     */
    email: string;
    /**
     * as the organizer typed it; may be empty
     *
     * @generated from field: string name = 3;
     */
    name: string;
};
/**
 * Describes the message tank.calendar.v1.Guest.
 * Use `create(GuestSchema)` to create a new message.
 */
export declare const GuestSchema: GenMessage<Guest>;
/**
 * @generated from message tank.calendar.v1.GuestInvite
 */
export type GuestInvite = Message<"tank.calendar.v1.GuestInvite"> & {
    /**
     * @generated from field: string email = 1;
     */
    email: string;
    /**
     * @generated from field: string name = 2;
     */
    name: string;
};
/**
 * Describes the message tank.calendar.v1.GuestInvite.
 * Use `create(GuestInviteSchema)` to create a new message.
 */
export declare const GuestInviteSchema: GenMessage<GuestInvite>;
/**
 * @generated from message tank.calendar.v1.CalendarEvent
 */
export type CalendarEvent = Message<"tank.calendar.v1.CalendarEvent"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string organizer_id = 3;
     */
    organizerId: string;
    /**
     * @generated from field: tank.calendar.v1.EventKind kind = 4;
     */
    kind: EventKind;
    /**
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * @generated from field: string description = 6;
     */
    description: string;
    /**
     * @generated from field: string location = 7;
     */
    location: string;
    /**
     * for a repeating event, the first occurrence's start; in a list, this occurrence's
     *
     * @generated from field: google.protobuf.Timestamp starts_at = 8;
     */
    startsAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ends_at = 9;
     */
    endsAt?: Timestamp;
    /**
     * whole days; starts_at is midnight of the first day in the organizer's time zone
     *
     * @generated from field: bool all_day = 10;
     */
    allDay: boolean;
    /**
     * @generated from field: tank.calendar.v1.Availability availability = 11;
     */
    availability: Availability;
    /**
     * @generated from field: tank.calendar.v1.Audience audience = 12;
     */
    audience: Audience;
    /**
     * AUDIENCE_CHANNEL: the channel invited. Otherwise the conversation a think tank runs in, when it has one
     *
     * @generated from field: string channel_id = 13;
     */
    channelId: string;
    /**
     * AUDIENCE_PEOPLE: the people invited; AUDIENCE_CHANNEL: those who have answered
     *
     * @generated from field: repeated tank.calendar.v1.Attendee attendees = 14;
     */
    attendees: Attendee[];
    /**
     * the event carries a video meeting
     *
     * @generated from field: bool think_tank = 15;
     */
    thinkTank: boolean;
    /**
     * the ScheduledThinkTank behind it, for StartThinkTank
     *
     * @generated from field: string scheduled_id = 16;
     */
    scheduledId: string;
    /**
     * set once someone started it
     *
     * @generated from field: string think_tank_id = 17;
     */
    thinkTankId: string;
    /**
     * Neural joins the think tank when it starts
     *
     * @generated from field: bool neural_enabled = 18;
     */
    neuralEnabled: boolean;
    /**
     * @generated from field: tank.calendar.v1.Recurrence recurrence = 19;
     */
    recurrence?: Recurrence;
    /**
     * the caller's own answer
     *
     * @generated from field: tank.calendar.v1.Response my_response = 20;
     */
    myResponse: Response;
    /**
     * which occurrence of a repeating event this row is; equals starts_at for a single one
     *
     * @generated from field: google.protobuf.Timestamp occurrence_start = 21;
     */
    occurrenceStart?: Timestamp;
    /**
     * IANA name the organizer made it in; only for display
     *
     * @generated from field: string time_zone = 22;
     */
    timeZone: string;
    /**
     * @generated from field: bool cancelled = 23;
     */
    cancelled: boolean;
    /**
     * Notifications to the event's channel or conversation, each in minutes before the start
     * (0 = when it starts), ascending. Not for out-of-office or reminders.
     *
     * @generated from field: repeated int32 reminder_minutes = 24;
     */
    reminderMinutes: number[];
    /**
     * guests outside the workspace; the event then has no channel
     *
     * @generated from field: repeated tank.calendar.v1.Guest guests = 25;
     */
    guests: Guest[];
    /**
     * a guest meeting's Atlas notes page, once written
     *
     * @generated from field: string notes_canvas_id = 26;
     */
    notesCanvasId: string;
    /**
     * meetings with a think tank: what it will cover, in order
     *
     * @generated from field: repeated tank.calendar.v1.AgendaEntry agenda = 27;
     */
    agenda: AgendaEntry[];
};
/**
 * Describes the message tank.calendar.v1.CalendarEvent.
 * Use `create(CalendarEventSchema)` to create a new message.
 */
export declare const CalendarEventSchema: GenMessage<CalendarEvent>;
/**
 * One line of a meeting's agenda; the think tank starts with it and Neural ticks it off.
 *
 * @generated from message tank.calendar.v1.AgendaEntry
 */
export type AgendaEntry = Message<"tank.calendar.v1.AgendaEntry"> & {
    /**
     * @generated from field: string title = 1;
     */
    title: string;
    /**
     * 0 when no time is set aside
     *
     * @generated from field: int32 minutes = 2;
     */
    minutes: number;
};
/**
 * Describes the message tank.calendar.v1.AgendaEntry.
 * Use `create(AgendaEntrySchema)` to create a new message.
 */
export declare const AgendaEntrySchema: GenMessage<AgendaEntry>;
/**
 * @generated from message tank.calendar.v1.CreateEventRequest
 */
export type CreateEventRequest = Message<"tank.calendar.v1.CreateEventRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.calendar.v1.EventKind kind = 2;
     */
    kind: EventKind;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string description = 4;
     */
    description: string;
    /**
     * @generated from field: string location = 5;
     */
    location: string;
    /**
     * @generated from field: google.protobuf.Timestamp starts_at = 6;
     */
    startsAt?: Timestamp;
    /**
     * after starts_at
     *
     * @generated from field: google.protobuf.Timestamp ends_at = 7;
     */
    endsAt?: Timestamp;
    /**
     * @generated from field: bool all_day = 8;
     */
    allDay: boolean;
    /**
     * @generated from field: tank.calendar.v1.Availability availability = 9;
     */
    availability: Availability;
    /**
     * @generated from field: tank.calendar.v1.Audience audience = 10;
     */
    audience: Audience;
    /**
     * required for AUDIENCE_CHANNEL
     *
     * @generated from field: string channel_id = 11;
     */
    channelId: string;
    /**
     * for AUDIENCE_PEOPLE; at most 8 people besides the organizer
     *
     * @generated from field: repeated string attendee_ids = 12;
     */
    attendeeIds: string[];
    /**
     * add a think tank; not for out-of-office
     *
     * @generated from field: bool think_tank = 13;
     */
    thinkTank: boolean;
    /**
     * @generated from field: bool neural_enabled = 14;
     */
    neuralEnabled: boolean;
    /**
     * @generated from field: tank.calendar.v1.Recurrence recurrence = 15;
     */
    recurrence?: Recurrence;
    /**
     * @generated from field: string time_zone = 16;
     */
    timeZone: string;
    /**
     * at most 10, each 0..40320 (4 weeks), no repeats
     *
     * @generated from field: repeated int32 reminder_minutes = 17;
     */
    reminderMinutes: number[];
    /**
     * Meetings only, with a think tank, at most 20. Any guest makes the audience AUDIENCE_PEOPLE
     * with no channel: channel_id must be empty.
     *
     * @generated from field: repeated tank.calendar.v1.GuestInvite guests = 18;
     */
    guests: GuestInvite[];
    /**
     * at most 30, titles at most 200 characters
     *
     * @generated from field: repeated tank.calendar.v1.AgendaEntry agenda = 19;
     */
    agenda: AgendaEntry[];
};
/**
 * Describes the message tank.calendar.v1.CreateEventRequest.
 * Use `create(CreateEventRequestSchema)` to create a new message.
 */
export declare const CreateEventRequestSchema: GenMessage<CreateEventRequest>;
/**
 * @generated from message tank.calendar.v1.CreateEventResponse
 */
export type CreateEventResponse = Message<"tank.calendar.v1.CreateEventResponse"> & {
    /**
     * @generated from field: tank.calendar.v1.CalendarEvent event = 1;
     */
    event?: CalendarEvent;
};
/**
 * Describes the message tank.calendar.v1.CreateEventResponse.
 * Use `create(CreateEventResponseSchema)` to create a new message.
 */
export declare const CreateEventResponseSchema: GenMessage<CreateEventResponse>;
/**
 * Organizer only. The event becomes exactly what the request describes. The audience can
 * change; people newly invited are told, people removed are not.
 *
 * @generated from message tank.calendar.v1.UpdateEventRequest
 */
export type UpdateEventRequest = Message<"tank.calendar.v1.UpdateEventRequest"> & {
    /**
     * @generated from field: string event_id = 1;
     */
    eventId: string;
    /**
     * @generated from field: tank.calendar.v1.EventKind kind = 2;
     */
    kind: EventKind;
    /**
     * @generated from field: string title = 3;
     */
    title: string;
    /**
     * @generated from field: string description = 4;
     */
    description: string;
    /**
     * @generated from field: string location = 5;
     */
    location: string;
    /**
     * @generated from field: google.protobuf.Timestamp starts_at = 6;
     */
    startsAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp ends_at = 7;
     */
    endsAt?: Timestamp;
    /**
     * @generated from field: bool all_day = 8;
     */
    allDay: boolean;
    /**
     * @generated from field: tank.calendar.v1.Availability availability = 9;
     */
    availability: Availability;
    /**
     * @generated from field: tank.calendar.v1.Audience audience = 10;
     */
    audience: Audience;
    /**
     * @generated from field: string channel_id = 11;
     */
    channelId: string;
    /**
     * @generated from field: repeated string attendee_ids = 12;
     */
    attendeeIds: string[];
    /**
     * @generated from field: bool think_tank = 13;
     */
    thinkTank: boolean;
    /**
     * @generated from field: bool neural_enabled = 14;
     */
    neuralEnabled: boolean;
    /**
     * @generated from field: tank.calendar.v1.Recurrence recurrence = 15;
     */
    recurrence?: Recurrence;
    /**
     * @generated from field: string time_zone = 16;
     */
    timeZone: string;
    /**
     * replaces the whole list
     *
     * @generated from field: repeated int32 reminder_minutes = 17;
     */
    reminderMinutes: number[];
    /**
     * replaces the whole list; guests newly added are emailed
     *
     * @generated from field: repeated tank.calendar.v1.GuestInvite guests = 18;
     */
    guests: GuestInvite[];
    /**
     * replaces the whole list
     *
     * @generated from field: repeated tank.calendar.v1.AgendaEntry agenda = 19;
     */
    agenda: AgendaEntry[];
};
/**
 * Describes the message tank.calendar.v1.UpdateEventRequest.
 * Use `create(UpdateEventRequestSchema)` to create a new message.
 */
export declare const UpdateEventRequestSchema: GenMessage<UpdateEventRequest>;
/**
 * @generated from message tank.calendar.v1.UpdateEventResponse
 */
export type UpdateEventResponse = Message<"tank.calendar.v1.UpdateEventResponse"> & {
    /**
     * @generated from field: tank.calendar.v1.CalendarEvent event = 1;
     */
    event?: CalendarEvent;
};
/**
 * Describes the message tank.calendar.v1.UpdateEventResponse.
 * Use `create(UpdateEventResponseSchema)` to create a new message.
 */
export declare const UpdateEventResponseSchema: GenMessage<UpdateEventResponse>;
/**
 * Organizer or a workspace admin. A cancelled event leaves every list.
 *
 * @generated from message tank.calendar.v1.CancelEventRequest
 */
export type CancelEventRequest = Message<"tank.calendar.v1.CancelEventRequest"> & {
    /**
     * @generated from field: string event_id = 1;
     */
    eventId: string;
};
/**
 * Describes the message tank.calendar.v1.CancelEventRequest.
 * Use `create(CancelEventRequestSchema)` to create a new message.
 */
export declare const CancelEventRequestSchema: GenMessage<CancelEventRequest>;
/**
 * @generated from message tank.calendar.v1.CancelEventResponse
 */
export type CancelEventResponse = Message<"tank.calendar.v1.CancelEventResponse"> & {};
/**
 * Describes the message tank.calendar.v1.CancelEventResponse.
 * Use `create(CancelEventResponseSchema)` to create a new message.
 */
export declare const CancelEventResponseSchema: GenMessage<CancelEventResponse>;
/**
 * @generated from message tank.calendar.v1.GetEventRequest
 */
export type GetEventRequest = Message<"tank.calendar.v1.GetEventRequest"> & {
    /**
     * @generated from field: string event_id = 1;
     */
    eventId: string;
};
/**
 * Describes the message tank.calendar.v1.GetEventRequest.
 * Use `create(GetEventRequestSchema)` to create a new message.
 */
export declare const GetEventRequestSchema: GenMessage<GetEventRequest>;
/**
 * @generated from message tank.calendar.v1.GetEventResponse
 */
export type GetEventResponse = Message<"tank.calendar.v1.GetEventResponse"> & {
    /**
     * @generated from field: tank.calendar.v1.CalendarEvent event = 1;
     */
    event?: CalendarEvent;
};
/**
 * Describes the message tank.calendar.v1.GetEventResponse.
 * Use `create(GetEventResponseSchema)` to create a new message.
 */
export declare const GetEventResponseSchema: GenMessage<GetEventResponse>;
/**
 * Every occurrence that overlaps [from, to) of the events the caller organizes, is invited
 * to directly, or reaches through a channel they are in. At most 62 days at a time.
 *
 * @generated from message tank.calendar.v1.ListEventsRequest
 */
export type ListEventsRequest = Message<"tank.calendar.v1.ListEventsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: google.protobuf.Timestamp from = 2;
     */
    from?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp to = 3;
     */
    to?: Timestamp;
};
/**
 * Describes the message tank.calendar.v1.ListEventsRequest.
 * Use `create(ListEventsRequestSchema)` to create a new message.
 */
export declare const ListEventsRequestSchema: GenMessage<ListEventsRequest>;
/**
 * @generated from message tank.calendar.v1.ListEventsResponse
 */
export type ListEventsResponse = Message<"tank.calendar.v1.ListEventsResponse"> & {
    /**
     * @generated from field: repeated tank.calendar.v1.CalendarEvent events = 1;
     */
    events: CalendarEvent[];
};
/**
 * Describes the message tank.calendar.v1.ListEventsResponse.
 * Use `create(ListEventsResponseSchema)` to create a new message.
 */
export declare const ListEventsResponseSchema: GenMessage<ListEventsResponse>;
/**
 * @generated from message tank.calendar.v1.RespondToEventRequest
 */
export type RespondToEventRequest = Message<"tank.calendar.v1.RespondToEventRequest"> & {
    /**
     * @generated from field: string event_id = 1;
     */
    eventId: string;
    /**
     * @generated from field: tank.calendar.v1.Response response = 2;
     */
    response: Response;
};
/**
 * Describes the message tank.calendar.v1.RespondToEventRequest.
 * Use `create(RespondToEventRequestSchema)` to create a new message.
 */
export declare const RespondToEventRequestSchema: GenMessage<RespondToEventRequest>;
/**
 * @generated from message tank.calendar.v1.RespondToEventResponse
 */
export type RespondToEventResponse = Message<"tank.calendar.v1.RespondToEventResponse"> & {
    /**
     * @generated from field: tank.calendar.v1.CalendarEvent event = 1;
     */
    event?: CalendarEvent;
};
/**
 * Describes the message tank.calendar.v1.RespondToEventResponse.
 * Use `create(RespondToEventResponseSchema)` to create a new message.
 */
export declare const RespondToEventResponseSchema: GenMessage<RespondToEventResponse>;
/**
 * A person's calendar inside a workspace: meetings, appointments, out-of-office and
 * reminders, the way Outlook, Teams and Google Calendar hold them. A Think Tank is one
 * option on an event, not a separate thing: an event can carry a video meeting, and the
 * room starts from it through ThinkTankService.StartThinkTank with scheduled_id.
 *
 * An event is invited either to a channel (everyone in it) or to people directly, never
 * a mix. Invitees answer with RespondToEvent.
 *
 * A meeting may also invite guests: people outside the workspace, by email. A meeting with
 * a guest belongs to no channel and no DM (AUDIENCE_PEOPLE, channel_id empty): its people
 * are told through their calendars and the guests by email, and its think tank's notes go
 * to one Atlas page that only its workspace attendees may open (notes_canvas_id).
 *
 * @generated from enum tank.calendar.v1.EventKind
 */
export declare enum EventKind {
    /**
     * @generated from enum value: EVENT_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * an appointment: a doctor, a call, a block with others or not
     *
     * @generated from enum value: EVENT_KIND_APPOINTMENT = 1;
     */
    APPOINTMENT = 1,
    /**
     * @generated from enum value: EVENT_KIND_OUT_OF_OFFICE = 2;
     */
    OUT_OF_OFFICE = 2,
    /**
     * a block for oneself; never has invitees
     *
     * @generated from enum value: EVENT_KIND_REMINDER = 3;
     */
    REMINDER = 3,
    /**
     * a meeting with invitees (a channel or people), a Think Tank by default
     *
     * @generated from enum value: EVENT_KIND_MEETING = 4;
     */
    MEETING = 4
}
/**
 * Describes the enum tank.calendar.v1.EventKind.
 */
export declare const EventKindSchema: GenEnum<EventKind>;
/**
 * How the time shows to others who can see it.
 *
 * @generated from enum tank.calendar.v1.Availability
 */
export declare enum Availability {
    /**
     * the kind decides: busy, out of office for OUT_OF_OFFICE
     *
     * @generated from enum value: AVAILABILITY_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: AVAILABILITY_BUSY = 1;
     */
    BUSY = 1,
    /**
     * @generated from enum value: AVAILABILITY_FREE = 2;
     */
    FREE = 2,
    /**
     * @generated from enum value: AVAILABILITY_TENTATIVE = 3;
     */
    TENTATIVE = 3,
    /**
     * @generated from enum value: AVAILABILITY_OUT_OF_OFFICE = 4;
     */
    OUT_OF_OFFICE = 4
}
/**
 * Describes the enum tank.calendar.v1.Availability.
 */
export declare const AvailabilitySchema: GenEnum<Availability>;
/**
 * @generated from enum tank.calendar.v1.Audience
 */
export declare enum Audience {
    /**
     * @generated from enum value: AUDIENCE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * only the organizer
     *
     * @generated from enum value: AUDIENCE_NONE = 1;
     */
    NONE = 1,
    /**
     * everyone in channel_id
     *
     * @generated from enum value: AUDIENCE_CHANNEL = 2;
     */
    CHANNEL = 2,
    /**
     * the listed attendees
     *
     * @generated from enum value: AUDIENCE_PEOPLE = 3;
     */
    PEOPLE = 3
}
/**
 * Describes the enum tank.calendar.v1.Audience.
 */
export declare const AudienceSchema: GenEnum<Audience>;
/**
 * @generated from enum tank.calendar.v1.Response
 */
export declare enum Response {
    /**
     * no answer yet
     *
     * @generated from enum value: RESPONSE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: RESPONSE_ACCEPTED = 1;
     */
    ACCEPTED = 1,
    /**
     * @generated from enum value: RESPONSE_TENTATIVE = 2;
     */
    TENTATIVE = 2,
    /**
     * @generated from enum value: RESPONSE_DECLINED = 3;
     */
    DECLINED = 3
}
/**
 * Describes the enum tank.calendar.v1.Response.
 */
export declare const ResponseSchema: GenEnum<Response>;
/**
 * @generated from enum tank.calendar.v1.Frequency
 */
export declare enum Frequency {
    /**
     * does not repeat
     *
     * @generated from enum value: FREQUENCY_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: FREQUENCY_DAILY = 1;
     */
    DAILY = 1,
    /**
     * @generated from enum value: FREQUENCY_WEEKLY = 2;
     */
    WEEKLY = 2,
    /**
     * @generated from enum value: FREQUENCY_MONTHLY = 3;
     */
    MONTHLY = 3,
    /**
     * @generated from enum value: FREQUENCY_YEARLY = 4;
     */
    YEARLY = 4,
    /**
     * every Monday to Friday; interval is always 1
     *
     * @generated from enum value: FREQUENCY_WEEKDAYS = 5;
     */
    WEEKDAYS = 5
}
/**
 * Describes the enum tank.calendar.v1.Frequency.
 */
export declare const FrequencySchema: GenEnum<Frequency>;
/**
 * @generated from service tank.calendar.v1.CalendarService
 */
export declare const CalendarService: GenService<{
    /**
     * @generated from rpc tank.calendar.v1.CalendarService.CreateEvent
     */
    createEvent: {
        methodKind: "unary";
        input: typeof CreateEventRequestSchema;
        output: typeof CreateEventResponseSchema;
    };
    /**
     * @generated from rpc tank.calendar.v1.CalendarService.UpdateEvent
     */
    updateEvent: {
        methodKind: "unary";
        input: typeof UpdateEventRequestSchema;
        output: typeof UpdateEventResponseSchema;
    };
    /**
     * @generated from rpc tank.calendar.v1.CalendarService.CancelEvent
     */
    cancelEvent: {
        methodKind: "unary";
        input: typeof CancelEventRequestSchema;
        output: typeof CancelEventResponseSchema;
    };
    /**
     * @generated from rpc tank.calendar.v1.CalendarService.GetEvent
     */
    getEvent: {
        methodKind: "unary";
        input: typeof GetEventRequestSchema;
        output: typeof GetEventResponseSchema;
    };
    /**
     * @generated from rpc tank.calendar.v1.CalendarService.ListEvents
     */
    listEvents: {
        methodKind: "unary";
        input: typeof ListEventsRequestSchema;
        output: typeof ListEventsResponseSchema;
    };
    /**
     * @generated from rpc tank.calendar.v1.CalendarService.RespondToEvent
     */
    respondToEvent: {
        methodKind: "unary";
        input: typeof RespondToEventRequestSchema;
        output: typeof RespondToEventResponseSchema;
    };
}>;
