export const ASSETS = {
  video: '/assets/video/warehouse-feed.mp4',
  map: '/assets/map/floorplan.svg',
} as const

export const ROS_CONFIG = {
  bridgeUrl: import.meta.env.VITE_ROSBRIDGE_URL ?? 'ws://localhost:9090',
  cameraTopic: import.meta.env.VITE_ROS_CAMERA_TOPIC ?? '/camera/image_raw',
  mapTopic: import.meta.env.VITE_ROS_MAP_TOPIC ?? '/map',
  cmdVelTopic: import.meta.env.VITE_ROS_CMD_VEL_TOPIC ?? '/cmd_vel',
} as const
