Beyond Code — photo placeholders
=================================

Drop real images into this folder using the filenames below. The Beyond Code
section reads src/data/interests.ts and will automatically render any file
that exists here — no code changes needed.

Recommended format: .webp, landscape or square, ~1600px on the long edge,
under ~400KB each (the gallery is decorative, not the hero image).

Astrophotography (up to 6 slots):
  astrophotography-01.webp
  astrophotography-02.webp
  astrophotography-03.webp
  astrophotography-04.webp
  astrophotography-05.webp
  astrophotography-06.webp

Wildlife (up to 3 slots):
  wildlife-01.webp
  wildlife-02.webp
  wildlife-03.webp

Drone (up to 3 slots):
  drone-01.webp
  drone-02.webp
  drone-03.webp

Basketball (up to 3 slots):
  basketball-01.webp
  basketball-02.webp
  basketball-03.webp

Travel (up to 3 slots):
  travel-01.webp
  travel-02.webp
  travel-03.webp

After adding a file, set its `src` (e.g. "/photos/astrophotography-01.webp")
on the matching entry in src/data/interests.ts. Until `src` is set, the
gallery renders an intentional empty-state tile naming the expected filename
— it never falls back to a stock or placeholder photo.
