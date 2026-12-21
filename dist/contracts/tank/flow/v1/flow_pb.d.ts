import type { GenEnum, GenFile, GenMessage, GenService } from "@bufbuild/protobuf/codegenv1";
import type { Timestamp } from "@bufbuild/protobuf/wkt";
import type { Message } from "@bufbuild/protobuf";
/**
 * Describes the file tank/flow/v1/flow.proto.
 */
export declare const file_tank_flow_v1_flow: GenFile;
/**
 * One direction the flow arrives from, and how much it counts when several are averaged.
 *
 * @generated from message tank.flow.v1.YawPoint
 */
export type YawPoint = Message<"tank.flow.v1.YawPoint"> & {
    /**
     * Degrees between the object's forward axis and the oncoming flow; 0 is head on.
     *
     * @generated from field: float yaw_deg = 1;
     */
    yawDeg: number;
    /**
     * Relative weight; all zero or absent means equal weights.
     *
     * @generated from field: float weight = 2;
     */
    weight: number;
};
/**
 * Describes the message tank.flow.v1.YawPoint.
 * Use `create(YawPointSchema)` to create a new message.
 */
export declare const YawPointSchema: GenMessage<YawPoint>;
/**
 * A part that turns (a wheel, a propeller), by the name in the run's part map.
 *
 * @generated from message tank.flow.v1.RotatingPart
 */
export type RotatingPart = Message<"tank.flow.v1.RotatingPart"> & {
    /**
     * @generated from field: string part = 1;
     */
    part: string;
    /**
     * Axis of rotation in the model's own frame, unit length: x, y, z.
     *
     * @generated from field: repeated float axis = 2;
     */
    axis: number[];
    /**
     * A point on the axis, metres: x, y, z. Empty means the part's centre.
     *
     * @generated from field: repeated float origin_m = 3;
     */
    originM: number[];
    /**
     * Radians per second. Zero means "rolls without slipping at the case's speed" for a wheel.
     *
     * @generated from field: float omega_rad_s = 4;
     */
    omegaRadS: number;
};
/**
 * Describes the message tank.flow.v1.RotatingPart.
 * Use `create(RotatingPartSchema)` to create a new message.
 */
export declare const RotatingPartSchema: GenMessage<RotatingPart>;
/**
 * The geometry a run is about. Exactly one of the three is set.
 *
 * @generated from message tank.flow.v1.Geometry
 */
export type Geometry = Message<"tank.flow.v1.Geometry"> & {
    /**
     * A finished reconstruction (tank.vision.v1): its repaired, scaled model is used.
     *
     * @generated from field: string reconstruction_id = 1;
     */
    reconstructionId: string;
    /**
     * An uploaded file (FilesService): STL, OBJ, GLB, STEP and the other formats the converter reads.
     *
     * @generated from field: string file_id = 2;
     */
    fileId: string;
    /**
     * A model object on a board: board id and object id.
     *
     * @generated from field: string board_id = 3;
     */
    boardId: string;
    /**
     * @generated from field: string object_id = 4;
     */
    objectId: string;
    /**
     * What one model unit is in metres when the file does not say; 0 means "already metres".
     *
     * @generated from field: float unit_m = 5;
     */
    unitM: number;
    /**
     * Which model axis points forward and which up: "+x" "-x" "+y" "-y" "+z" "-z". Empty means the
     * server's reading of the shape (longest horizontal extent forward, +y up).
     *
     * @generated from field: string forward = 6;
     */
    forward: string;
    /**
     * @generated from field: string up = 7;
     */
    up: string;
};
/**
 * Describes the message tank.flow.v1.Geometry.
 * Use `create(GeometrySchema)` to create a new message.
 */
export declare const GeometrySchema: GenMessage<Geometry>;
/**
 * The situation: everything the solver and the fast model are told besides the shape.
 *
 * @generated from message tank.flow.v1.FlowCase
 */
export type FlowCase = Message<"tank.flow.v1.FlowCase"> & {
    /**
     * @generated from field: tank.flow.v1.Geometry geometry = 1;
     */
    geometry?: Geometry;
    /**
     * @generated from field: tank.flow.v1.Scenario scenario = 2;
     */
    scenario: Scenario;
    /**
     * @generated from field: tank.flow.v1.Fluid fluid = 3;
     */
    fluid: Fluid;
    /**
     * Speed of the oncoming flow relative to the object, metres per second.
     *
     * @generated from field: float speed_mps = 4;
     */
    speedMps: number;
    /**
     * The directions to run. Empty means one run head on.
     *
     * @generated from field: repeated tank.flow.v1.YawPoint yaw = 5;
     */
    yaw: YawPoint[];
    /**
     * Air state. Zeros mean sea level at 15 °C.
     *
     * @generated from field: float altitude_m = 6;
     */
    altitudeM: number;
    /**
     * @generated from field: float temperature_c = 7;
     */
    temperatureC: number;
    /**
     * Ground vehicles: the road moves with the flow (true unless told otherwise), and the gap under
     * the object's lowest point in metres (0 keeps the model as it stands).
     *
     * @generated from field: bool fixed_ground = 8;
     */
    fixedGround: boolean;
    /**
     * @generated from field: float ground_clearance_m = 9;
     */
    groundClearanceM: number;
    /**
     * @generated from field: repeated tank.flow.v1.RotatingPart rotating = 10;
     */
    rotating: RotatingPart[];
    /**
     * The area coefficients are referred to, square metres. 0 means the frontal area, measured by code.
     *
     * @generated from field: float reference_area_m2 = 11;
     */
    referenceAreaM2: number;
};
/**
 * Describes the message tank.flow.v1.FlowCase.
 * Use `create(FlowCaseSchema)` to create a new message.
 */
export declare const FlowCaseSchema: GenMessage<FlowCase>;
/**
 * What a run will cost and how long it should take, said before it starts.
 *
 * @generated from message tank.flow.v1.Quote
 */
export type Quote = Message<"tank.flow.v1.Quote"> & {
    /**
     * @generated from field: tank.flow.v1.RunKind kind = 1;
     */
    kind: RunKind;
    /**
     * @generated from field: tank.flow.v1.Fidelity fidelity = 2;
     */
    fidelity: Fidelity;
    /**
     * Cells the mesh is expected to have.
     *
     * @generated from field: int64 cells = 3;
     */
    cells: bigint;
    /**
     * Metered units: solve minutes (normalised CPU minutes) or estimates.
     *
     * @generated from field: double units = 4;
     */
    units: number;
    /**
     * @generated from field: string unit = 5;
     */
    unit: string;
    /**
     * US cents, as the account will be charged.
     *
     * @generated from field: int64 cost_cents = 6;
     */
    costCents: bigint;
    /**
     * Seconds until the result, as a range.
     *
     * @generated from field: int32 seconds_min = 7;
     */
    secondsMin: number;
    /**
     * @generated from field: int32 seconds_max = 8;
     */
    secondsMax: number;
    /**
     * True when starting needs an admin's yes (above the threshold, or the cap is reached).
     *
     * @generated from field: bool needs_approval = 9;
     */
    needsApproval: boolean;
    /**
     * One sentence for the person, written by the server.
     *
     * @generated from field: string note = 10;
     */
    note: string;
};
/**
 * Describes the message tank.flow.v1.Quote.
 * Use `create(QuoteSchema)` to create a new message.
 */
export declare const QuoteSchema: GenMessage<Quote>;
/**
 * Forces and their coefficients for one direction, or the weighted average over all of them.
 *
 * @generated from message tank.flow.v1.Forces
 */
export type Forces = Message<"tank.flow.v1.Forces"> & {
    /**
     * @generated from field: float yaw_deg = 1;
     */
    yawDeg: number;
    /**
     * Coefficients on the reference area: drag, lift, side.
     *
     * @generated from field: float cd = 2;
     */
    cd: number;
    /**
     * @generated from field: float cl = 3;
     */
    cl: number;
    /**
     * @generated from field: float cs = 4;
     */
    cs: number;
    /**
     * Moment coefficients about the reference point: roll, pitch, yaw.
     *
     * @generated from field: float cm_roll = 5;
     */
    cmRoll: number;
    /**
     * @generated from field: float cm_pitch = 6;
     */
    cmPitch: number;
    /**
     * @generated from field: float cm_yaw = 7;
     */
    cmYaw: number;
    /**
     * Drag area, square metres.
     *
     * @generated from field: float cda_m2 = 8;
     */
    cdaM2: number;
    /**
     * Newtons.
     *
     * @generated from field: float drag_n = 9;
     */
    dragN: number;
    /**
     * @generated from field: float lift_n = 10;
     */
    liftN: number;
    /**
     * @generated from field: float side_n = 11;
     */
    sideN: number;
    /**
     * Watts needed to push through the fluid at the case's speed.
     *
     * @generated from field: float power_w = 12;
     */
    powerW: number;
    /**
     * Kilowatt hours the drag costs over 100 km at that speed.
     *
     * @generated from field: float energy_kwh_per_100km = 13;
     */
    energyKwhPer100km: number;
    /**
     * @generated from field: float reference_area_m2 = 14;
     */
    referenceAreaM2: number;
    /**
     * How far the figure may be off, as a fraction of drag (0.08 = ±8%). 0 means not stated.
     *
     * @generated from field: float uncertainty = 15;
     */
    uncertainty: number;
};
/**
 * Describes the message tank.flow.v1.Forces.
 * Use `create(ForcesSchema)` to create a new message.
 */
export declare const ForcesSchema: GenMessage<Forces>;
/**
 * One named part's share of the forces ("mirror, left", "rear wheel", "trailer back").
 *
 * @generated from message tank.flow.v1.PartForces
 */
export type PartForces = Message<"tank.flow.v1.PartForces"> & {
    /**
     * @generated from field: string part = 1;
     */
    part: string;
    /**
     * @generated from field: float drag_n = 2;
     */
    dragN: number;
    /**
     * @generated from field: float lift_n = 3;
     */
    liftN: number;
    /**
     * @generated from field: float side_n = 4;
     */
    sideN: number;
    /**
     * This part's share of the whole drag, 0..1 (a part that pushes forward is negative).
     *
     * @generated from field: float drag_share = 5;
     */
    dragShare: number;
};
/**
 * Describes the message tank.flow.v1.PartForces.
 * Use `create(PartForcesSchema)` to create a new message.
 */
export declare const PartForcesSchema: GenMessage<PartForces>;
/**
 * Files a run wrote, all through FilesService.
 *
 * @generated from message tank.flow.v1.Fields
 */
export type Fields = Message<"tank.flow.v1.Fields"> & {
    /**
     * The surface as a GLB: vertex colours are the pressure coefficient through the server's colour
     * scale, and _CP / _SHEAR vertex attributes carry the numbers.
     *
     * @generated from field: string surface_glb_file_id = 1;
     */
    surfaceGlbFileId: string;
    /**
     * Streamlines as JSON: { "lines": [ { "points": [x,y,z,…], "speed": [v,…] } ] }, metres, model frame.
     *
     * @generated from field: string streamlines_file_id = 2;
     */
    streamlinesFileId: string;
    /**
     * The whole result for ParaView and other tools (VTK, zipped).
     *
     * @generated from field: string vtk_file_id = 3;
     */
    vtkFileId: string;
    /**
     * The range the colours span: pressure coefficient at the cold and the warm end.
     *
     * @generated from field: float cp_min = 4;
     */
    cpMin: number;
    /**
     * @generated from field: float cp_max = 5;
     */
    cpMax: number;
    /**
     * A picture of the result for lists and cards.
     *
     * @generated from field: string poster_file_id = 6;
     */
    posterFileId: string;
    /**
     * Free stream speed the streamline speeds are measured against, metres per second.
     *
     * @generated from field: float speed_mps = 7;
     */
    speedMps: number;
};
/**
 * Describes the message tank.flow.v1.Fields.
 * Use `create(FieldsSchema)` to create a new message.
 */
export declare const FieldsSchema: GenMessage<Fields>;
/**
 * Where a figure came from, so it can be reproduced and trusted to the right degree.
 *
 * @generated from message tank.flow.v1.Provenance
 */
export type Provenance = Message<"tank.flow.v1.Provenance"> & {
    /**
     * @generated from field: tank.flow.v1.RunKind kind = 1;
     */
    kind: RunKind;
    /**
     * "openfoam" or the fast model's name.
     *
     * @generated from field: string engine = 2;
     */
    engine: string;
    /**
     * @generated from field: string engine_version = 3;
     */
    engineVersion: string;
    /**
     * The scenario template and turbulence model ("ground-vehicle/kOmegaSST").
     *
     * @generated from field: string method = 4;
     */
    method: string;
    /**
     * @generated from field: int64 cells = 5;
     */
    cells: bigint;
    /**
     * 0..1 from the mesher's own checks.
     *
     * @generated from field: float mesh_quality = 6;
     */
    meshQuality: number;
    /**
     * True when the forces had stopped changing before the solver stopped.
     *
     * @generated from field: bool converged = 7;
     */
    converged: boolean;
    /**
     * @generated from field: int32 iterations = 8;
     */
    iterations: number;
    /**
     * What was done to the shape before it could be used ("Holes closed: 14").
     *
     * @generated from field: repeated string notes = 9;
     */
    notes: string[];
};
/**
 * Describes the message tank.flow.v1.Provenance.
 * Use `create(ProvenanceSchema)` to create a new message.
 */
export declare const ProvenanceSchema: GenMessage<Provenance>;
/**
 * @generated from message tank.flow.v1.FlowRun
 */
export type FlowRun = Message<"tank.flow.v1.FlowRun"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * @generated from field: string workspace_id = 2;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 3;
     */
    channelId: string;
    /**
     * @generated from field: string created_by = 4;
     */
    createdBy: string;
    /**
     * A name for lists: the model's name and the speed.
     *
     * @generated from field: string title = 5;
     */
    title: string;
    /**
     * @generated from field: tank.flow.v1.FlowCase case = 6;
     */
    case?: FlowCase;
    /**
     * @generated from field: tank.flow.v1.RunKind kind = 7;
     */
    kind: RunKind;
    /**
     * @generated from field: tank.flow.v1.Fidelity fidelity = 8;
     */
    fidelity: Fidelity;
    /**
     * @generated from field: tank.flow.v1.RunState state = 9;
     */
    state: RunState;
    /**
     * 0..1 while it runs, and one line saying what is happening.
     *
     * @generated from field: float progress = 10;
     */
    progress: number;
    /**
     * @generated from field: string status = 11;
     */
    status: string;
    /**
     * Set when failed, in words a person can act on.
     *
     * @generated from field: string error = 12;
     */
    error: string;
    /**
     * @generated from field: tank.flow.v1.Quote quote = 13;
     */
    quote?: Quote;
    /**
     * The weighted average over the case's directions, then each direction.
     *
     * @generated from field: tank.flow.v1.Forces forces = 14;
     */
    forces?: Forces;
    /**
     * @generated from field: repeated tank.flow.v1.Forces by_yaw = 15;
     */
    byYaw: Forces[];
    /**
     * @generated from field: repeated tank.flow.v1.PartForces parts = 16;
     */
    parts: PartForces[];
    /**
     * @generated from field: tank.flow.v1.Fields fields = 17;
     */
    fields?: Fields;
    /**
     * @generated from field: tank.flow.v1.Provenance provenance = 18;
     */
    provenance?: Provenance;
    /**
     * What was charged, US cents and metered units.
     *
     * @generated from field: int64 cost_cents = 19;
     */
    costCents: bigint;
    /**
     * @generated from field: double units = 20;
     */
    units: number;
    /**
     * @generated from field: google.protobuf.Timestamp created_at = 21;
     */
    createdAt?: Timestamp;
    /**
     * @generated from field: google.protobuf.Timestamp finished_at = 22;
     */
    finishedAt?: Timestamp;
    /**
     * The builder's own customer this run was for (API use); echoed in usage.
     *
     * @generated from field: string end_user = 23;
     */
    endUser: string;
    /**
     * The run this one is compared with by default (an earlier variant of the same shape).
     *
     * @generated from field: string baseline_id = 24;
     */
    baselineId: string;
};
/**
 * Describes the message tank.flow.v1.FlowRun.
 * Use `create(FlowRunSchema)` to create a new message.
 */
export declare const FlowRunSchema: GenMessage<FlowRun>;
/**
 * @generated from message tank.flow.v1.QuoteFlowRequest
 */
export type QuoteFlowRequest = Message<"tank.flow.v1.QuoteFlowRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: tank.flow.v1.FlowCase case = 2;
     */
    case?: FlowCase;
    /**
     * @generated from field: tank.flow.v1.RunKind kind = 3;
     */
    kind: RunKind;
    /**
     * @generated from field: tank.flow.v1.Fidelity fidelity = 4;
     */
    fidelity: Fidelity;
};
/**
 * Describes the message tank.flow.v1.QuoteFlowRequest.
 * Use `create(QuoteFlowRequestSchema)` to create a new message.
 */
export declare const QuoteFlowRequestSchema: GenMessage<QuoteFlowRequest>;
/**
 * @generated from message tank.flow.v1.QuoteFlowResponse
 */
export type QuoteFlowResponse = Message<"tank.flow.v1.QuoteFlowResponse"> & {
    /**
     * @generated from field: tank.flow.v1.Quote quote = 1;
     */
    quote?: Quote;
    /**
     * Frontal area and size the server measured, so the person can see the shape was read right.
     *
     * @generated from field: float frontal_area_m2 = 2;
     */
    frontalAreaM2: number;
    /**
     * @generated from field: repeated float size_m = 3;
     */
    sizeM: number[];
};
/**
 * Describes the message tank.flow.v1.QuoteFlowResponse.
 * Use `create(QuoteFlowResponseSchema)` to create a new message.
 */
export declare const QuoteFlowResponseSchema: GenMessage<QuoteFlowResponse>;
/**
 * @generated from message tank.flow.v1.StartFlowRequest
 */
export type StartFlowRequest = Message<"tank.flow.v1.StartFlowRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * @generated from field: string channel_id = 2;
     */
    channelId: string;
    /**
     * @generated from field: tank.flow.v1.FlowCase case = 3;
     */
    case?: FlowCase;
    /**
     * @generated from field: tank.flow.v1.RunKind kind = 4;
     */
    kind: RunKind;
    /**
     * @generated from field: tank.flow.v1.Fidelity fidelity = 5;
     */
    fidelity: Fidelity;
    /**
     * The most this run may cost, US cents; a quote above it is refused. 0 means the account's rule.
     *
     * @generated from field: int64 max_cost_cents = 6;
     */
    maxCostCents: bigint;
    /**
     * @generated from field: string end_user = 7;
     */
    endUser: string;
    /**
     * @generated from field: string baseline_id = 8;
     */
    baselineId: string;
    /**
     * Makes a retry safe: the same key returns the first run.
     *
     * @generated from field: string idempotency_key = 9;
     */
    idempotencyKey: string;
};
/**
 * Describes the message tank.flow.v1.StartFlowRequest.
 * Use `create(StartFlowRequestSchema)` to create a new message.
 */
export declare const StartFlowRequestSchema: GenMessage<StartFlowRequest>;
/**
 * @generated from message tank.flow.v1.StartFlowResponse
 */
export type StartFlowResponse = Message<"tank.flow.v1.StartFlowResponse"> & {
    /**
     * @generated from field: tank.flow.v1.FlowRun run = 1;
     */
    run?: FlowRun;
};
/**
 * Describes the message tank.flow.v1.StartFlowResponse.
 * Use `create(StartFlowResponseSchema)` to create a new message.
 */
export declare const StartFlowResponseSchema: GenMessage<StartFlowResponse>;
/**
 * @generated from message tank.flow.v1.GetFlowRequest
 */
export type GetFlowRequest = Message<"tank.flow.v1.GetFlowRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.flow.v1.GetFlowRequest.
 * Use `create(GetFlowRequestSchema)` to create a new message.
 */
export declare const GetFlowRequestSchema: GenMessage<GetFlowRequest>;
/**
 * @generated from message tank.flow.v1.GetFlowResponse
 */
export type GetFlowResponse = Message<"tank.flow.v1.GetFlowResponse"> & {
    /**
     * @generated from field: tank.flow.v1.FlowRun run = 1;
     */
    run?: FlowRun;
};
/**
 * Describes the message tank.flow.v1.GetFlowResponse.
 * Use `create(GetFlowResponseSchema)` to create a new message.
 */
export declare const GetFlowResponseSchema: GenMessage<GetFlowResponse>;
/**
 * @generated from message tank.flow.v1.WatchFlowRequest
 */
export type WatchFlowRequest = Message<"tank.flow.v1.WatchFlowRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.flow.v1.WatchFlowRequest.
 * Use `create(WatchFlowRequestSchema)` to create a new message.
 */
export declare const WatchFlowRequestSchema: GenMessage<WatchFlowRequest>;
/**
 * @generated from message tank.flow.v1.WatchFlowResponse
 */
export type WatchFlowResponse = Message<"tank.flow.v1.WatchFlowResponse"> & {
    /**
     * @generated from field: tank.flow.v1.FlowRun run = 1;
     */
    run?: FlowRun;
};
/**
 * Describes the message tank.flow.v1.WatchFlowResponse.
 * Use `create(WatchFlowResponseSchema)` to create a new message.
 */
export declare const WatchFlowResponseSchema: GenMessage<WatchFlowResponse>;
/**
 * @generated from message tank.flow.v1.ListFlowsRequest
 */
export type ListFlowsRequest = Message<"tank.flow.v1.ListFlowsRequest"> & {
    /**
     * @generated from field: string workspace_id = 1;
     */
    workspaceId: string;
    /**
     * Only runs about this reconstruction, file or board object, when set.
     *
     * @generated from field: string reconstruction_id = 2;
     */
    reconstructionId: string;
    /**
     * @generated from field: string file_id = 3;
     */
    fileId: string;
    /**
     * @generated from field: string object_id = 4;
     */
    objectId: string;
    /**
     * @generated from field: int32 limit = 5;
     */
    limit: number;
    /**
     * @generated from field: string cursor = 6;
     */
    cursor: string;
};
/**
 * Describes the message tank.flow.v1.ListFlowsRequest.
 * Use `create(ListFlowsRequestSchema)` to create a new message.
 */
export declare const ListFlowsRequestSchema: GenMessage<ListFlowsRequest>;
/**
 * @generated from message tank.flow.v1.ListFlowsResponse
 */
export type ListFlowsResponse = Message<"tank.flow.v1.ListFlowsResponse"> & {
    /**
     * @generated from field: repeated tank.flow.v1.FlowRun runs = 1;
     */
    runs: FlowRun[];
    /**
     * @generated from field: string next_cursor = 2;
     */
    nextCursor: string;
};
/**
 * Describes the message tank.flow.v1.ListFlowsResponse.
 * Use `create(ListFlowsResponseSchema)` to create a new message.
 */
export declare const ListFlowsResponseSchema: GenMessage<ListFlowsResponse>;
/**
 * @generated from message tank.flow.v1.CancelFlowRequest
 */
export type CancelFlowRequest = Message<"tank.flow.v1.CancelFlowRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.flow.v1.CancelFlowRequest.
 * Use `create(CancelFlowRequestSchema)` to create a new message.
 */
export declare const CancelFlowRequestSchema: GenMessage<CancelFlowRequest>;
/**
 * @generated from message tank.flow.v1.CancelFlowResponse
 */
export type CancelFlowResponse = Message<"tank.flow.v1.CancelFlowResponse"> & {
    /**
     * @generated from field: tank.flow.v1.FlowRun run = 1;
     */
    run?: FlowRun;
};
/**
 * Describes the message tank.flow.v1.CancelFlowResponse.
 * Use `create(CancelFlowResponseSchema)` to create a new message.
 */
export declare const CancelFlowResponseSchema: GenMessage<CancelFlowResponse>;
/**
 * An admin's yes to a run waiting in NEEDS_APPROVAL.
 *
 * @generated from message tank.flow.v1.ApproveFlowRequest
 */
export type ApproveFlowRequest = Message<"tank.flow.v1.ApproveFlowRequest"> & {
    /**
     * @generated from field: string id = 1;
     */
    id: string;
};
/**
 * Describes the message tank.flow.v1.ApproveFlowRequest.
 * Use `create(ApproveFlowRequestSchema)` to create a new message.
 */
export declare const ApproveFlowRequestSchema: GenMessage<ApproveFlowRequest>;
/**
 * @generated from message tank.flow.v1.ApproveFlowResponse
 */
export type ApproveFlowResponse = Message<"tank.flow.v1.ApproveFlowResponse"> & {
    /**
     * @generated from field: tank.flow.v1.FlowRun run = 1;
     */
    run?: FlowRun;
};
/**
 * Describes the message tank.flow.v1.ApproveFlowResponse.
 * Use `create(ApproveFlowResponseSchema)` to create a new message.
 */
export declare const ApproveFlowResponseSchema: GenMessage<ApproveFlowResponse>;
/**
 * Where the object is and what holds it.
 *
 * @generated from enum tank.flow.v1.Scenario
 */
export declare enum Scenario {
    /**
     * @generated from enum value: SCENARIO_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * On a road: the ground moves under it and its wheels may turn.
     *
     * @generated from enum value: SCENARIO_GROUND_VEHICLE = 1;
     */
    GROUND_VEHICLE = 1,
    /**
     * In open air with nothing near it: a drone, a rider measured alone, a projectile.
     *
     * @generated from enum value: SCENARIO_FREE_AIR = 2;
     */
    FREE_AIR = 2,
    /**
     * Fixed to the ground in wind: a building, a sign, a mast.
     *
     * @generated from enum value: SCENARIO_STRUCTURE = 3;
     */
    STRUCTURE = 3
}
/**
 * Describes the enum tank.flow.v1.Scenario.
 */
export declare const ScenarioSchema: GenEnum<Scenario>;
/**
 * @generated from enum tank.flow.v1.Fluid
 */
export declare enum Fluid {
    /**
     * @generated from enum value: FLUID_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: FLUID_AIR = 1;
     */
    AIR = 1,
    /**
     * Reserved for later; refused until the solver templates exist.
     *
     * @generated from enum value: FLUID_WATER = 2;
     */
    WATER = 2
}
/**
 * Describes the enum tank.flow.v1.Fluid.
 */
export declare const FluidSchema: GenEnum<Fluid>;
/**
 * Solved by the CFD solver, or estimated by the fast model.
 *
 * @generated from enum tank.flow.v1.RunKind
 */
export declare enum RunKind {
    /**
     * @generated from enum value: RUN_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: RUN_KIND_SOLVE = 1;
     */
    SOLVE = 1,
    /**
     * @generated from enum value: RUN_KIND_ESTIMATE = 2;
     */
    ESTIMATE = 2
}
/**
 * Describes the enum tank.flow.v1.RunKind.
 */
export declare const RunKindSchema: GenEnum<RunKind>;
/**
 * How fine a solve is. Coarser is cheaper and less exact; the quote says what each costs.
 *
 * @generated from enum tank.flow.v1.Fidelity
 */
export declare enum Fidelity {
    /**
     * @generated from enum value: FIDELITY_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: FIDELITY_DRAFT = 1;
     */
    DRAFT = 1,
    /**
     * @generated from enum value: FIDELITY_STANDARD = 2;
     */
    STANDARD = 2,
    /**
     * @generated from enum value: FIDELITY_FINE = 3;
     */
    FINE = 3
}
/**
 * Describes the enum tank.flow.v1.Fidelity.
 */
export declare const FidelitySchema: GenEnum<Fidelity>;
/**
 * @generated from enum tank.flow.v1.RunState
 */
export declare enum RunState {
    /**
     * @generated from enum value: RUN_STATE_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: RUN_STATE_QUEUED = 1;
     */
    QUEUED = 1,
    /**
     * Reading, repairing and orienting the shape.
     *
     * @generated from enum value: RUN_STATE_PREPARING = 2;
     */
    PREPARING = 2,
    /**
     * @generated from enum value: RUN_STATE_MESHING = 3;
     */
    MESHING = 3,
    /**
     * @generated from enum value: RUN_STATE_SOLVING = 4;
     */
    SOLVING = 4,
    /**
     * Writing fields, streamlines and figures.
     *
     * @generated from enum value: RUN_STATE_FINISHING = 5;
     */
    FINISHING = 5,
    /**
     * @generated from enum value: RUN_STATE_DONE = 6;
     */
    DONE = 6,
    /**
     * @generated from enum value: RUN_STATE_FAILED = 7;
     */
    FAILED = 7,
    /**
     * @generated from enum value: RUN_STATE_CANCELLED = 8;
     */
    CANCELLED = 8,
    /**
     * The price is above what the account lets run unasked; ApproveFlow starts it.
     *
     * @generated from enum value: RUN_STATE_NEEDS_APPROVAL = 9;
     */
    NEEDS_APPROVAL = 9
}
/**
 * Describes the enum tank.flow.v1.RunState.
 */
export declare const RunStateSchema: GenEnum<RunState>;
/**
 * @generated from service tank.flow.v1.FlowService
 */
export declare const FlowService: GenService<{
    /**
     * What a run would cost and take; reads the shape, starts nothing, charges nothing.
     *
     * @generated from rpc tank.flow.v1.FlowService.QuoteFlow
     */
    quoteFlow: {
        methodKind: "unary";
        input: typeof QuoteFlowRequestSchema;
        output: typeof QuoteFlowResponseSchema;
    };
    /**
     * @generated from rpc tank.flow.v1.FlowService.StartFlow
     */
    startFlow: {
        methodKind: "unary";
        input: typeof StartFlowRequestSchema;
        output: typeof StartFlowResponseSchema;
    };
    /**
     * @generated from rpc tank.flow.v1.FlowService.GetFlow
     */
    getFlow: {
        methodKind: "unary";
        input: typeof GetFlowRequestSchema;
        output: typeof GetFlowResponseSchema;
    };
    /**
     * The run each time it changes, until it ends.
     *
     * @generated from rpc tank.flow.v1.FlowService.WatchFlow
     */
    watchFlow: {
        methodKind: "server_streaming";
        input: typeof WatchFlowRequestSchema;
        output: typeof WatchFlowResponseSchema;
    };
    /**
     * @generated from rpc tank.flow.v1.FlowService.ListFlows
     */
    listFlows: {
        methodKind: "unary";
        input: typeof ListFlowsRequestSchema;
        output: typeof ListFlowsResponseSchema;
    };
    /**
     * @generated from rpc tank.flow.v1.FlowService.CancelFlow
     */
    cancelFlow: {
        methodKind: "unary";
        input: typeof CancelFlowRequestSchema;
        output: typeof CancelFlowResponseSchema;
    };
    /**
     * @generated from rpc tank.flow.v1.FlowService.ApproveFlow
     */
    approveFlow: {
        methodKind: "unary";
        input: typeof ApproveFlowRequestSchema;
        output: typeof ApproveFlowResponseSchema;
    };
}>;
