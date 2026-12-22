// Namespaced barrel over the vendored contracts so same-named messages in
// different packages never collide (e.g. SetStatusRequest in presence and agent).
// Vendored from tactical-agent-neural-knowledge/contracts at the sha in ./VERSION
// by scripts/sync-contracts.sh.

export * as agent from "./tank/agent/v1/agent_pb.js";
export * as assets from "./tank/assets/v1/assets_pb.js";
export * as auth from "./tank/auth/v1/auth_pb.js";
export * as blocks from "./tank/blocks/v1/blocks_pb.js";
export * as calendar from "./tank/calendar/v1/calendar_pb.js";
export * as breakout from "./tank/channel/v1/breakout_pb.js";
export * as channel from "./tank/channel/v1/channel_pb.js";
export * as connections from "./tank/channel/v1/connections_pb.js";
export * as envvars from "./tank/envvars/v1/envvars_pb.js";
export * as events from "./tank/events/v1/events_pb.js";
export * as files from "./tank/files/v1/files_pb.js";
export * as media from "./tank/files/v1/media_pb.js";
export * as flow from "./tank/flow/v1/flow_pb.js";
export * as guardrails from "./tank/guardrails/v1/guardrails_pb.js";
export * as guide from "./tank/guide/v1/guide_pb.js";
export * as huddle from "./tank/huddle/v1/huddle_pb.js";
export * as infra from "./tank/infra/v1/infra_pb.js";
export * as message from "./tank/message/v1/message_pb.js";
export * as notification from "./tank/notification/v1/notification_pb.js";
export * as presence from "./tank/presence/v1/presence_pb.js";
export * as realtime from "./tank/realtime/v1/realtime_pb.js";
export * as results from "./tank/results/v1/results_pb.js";
export * as review from "./tank/review/v1/review_pb.js";
export * as richtext from "./tank/richtext/v1/richtext_pb.js";
export * as search from "./tank/search/v1/search_pb.js";
export * as task from "./tank/task/v1/task_pb.js";
export * as thinktank from "./tank/thinktank/v1/thinktank_pb.js";
export * as vision from "./tank/vision/v1/vision_pb.js";
export * as workspace from "./tank/workspace/v1/workspace_pb.js";
