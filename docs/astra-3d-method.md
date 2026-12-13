# Method brief for outside AI tower modelling (Astra 6.3 and similar)

First test: Waldorf Astoria Residences Miami (13 Dec 2026). The tower was good: nine offset cubes, a lighter crown, and a cube schedule with sources. The base was weak: a single tilted glass box standing on an empty grey plane.
The full brief we give the model is in the chat of 13 Dec 2026 and repeated here so each new project can reuse it.

Output contract (so models drop into our map):
- ES module `export function build(THREE)` returning a Group. Units are metres, +Y up, −Z north, +X east, origin at the centre of the lot at grade.
- No textures or loaders. Triangle budget about 40k per tower (80k for heroes).
- Material names: glass, slab, frame, accent, plus stone, lobby (emissive interior glow) and ground (site paving and planting).
- Return a schedule table with sources and a confidence level per element. Every guess is marked as a guess.
