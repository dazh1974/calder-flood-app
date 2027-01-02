# Separate geographical rendering from flood simulation

MapLibre GL JS and CesiumJS render a shared geographical model through separate adapters. Synchronise view position, selection, layers and playback time across views while keeping simulation logic independent of both engines. This adds adapter work but allows future photorealistic rendering without changing the flood model.
