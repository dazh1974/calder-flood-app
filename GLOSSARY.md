# Upper Calder Valley flood risk

Residents, local businesses and flood wardens use a shared vocabulary to describe local flood risk and conditions upstream.

## Language

**Upper Calder Valley**:
For this project, the entire area that drains into the River Calder and its tributaries upstream of and including Luddenden Foot. The catchment boundary follows the land that drains to this point, even where it crosses county or other administrative boundaries.

**Monitoring**:
Tracking observed river levels and rainfall alongside official flood warnings.

**Forecasting**:
Estimating future conditions such as river levels using upstream observations, historical data and weather forecasts. An official forecast comes from the responsible authority, while an app-generated forecast is the application's own estimate.

**Flood simulation**:
Modelling how water moves across terrain and which areas could flood under a given set of conditions.

**Scenario Mode**:
A way to explore a **Historical replay** or **Hypothetical simulation** separately from live conditions.

**Historical replay**:
A reconstruction of a past flood event over time using records from that event.

**Hypothetical simulation**:
A **Flood simulation** that explores what could happen under assumed conditions, such as several tributaries peaking at the same time.

### Terrain

**Digital terrain model (DTM)**:
A representation of bare-earth elevations with buildings and vegetation removed.

**Digital surface model (DSM)**:
A representation of surface elevations including features such as rooftops and tree canopies.

**Hydrologically conditioned terrain**:
Terrain adjusted to represent how water flows through the landscape, including drainage paths obscured in the elevation data.

**Rendered terrain**:
The visible representation of the land surface, which may show different levels of detail at different viewing distances.

**Vertical exaggeration**:
An increase in the displayed scale of heights relative to horizontal distances that makes changes in relief more visible.

**River cross-section**:
A profile across a river channel showing the shape of the bed and banks at a particular location.

**Upstream contributing area**:
The land from which water drains to a selected point on a watercourse.

### Types of flooding

**Fluvial flooding**:
Flooding caused by a river or stream overflowing its banks.

**Pluvial flooding**:
Flooding caused by rainwater accumulating or flowing over land faster than it can soak in or drain away.
_Also called_ surface water flooding.

**Groundwater flooding**:
Flooding caused by groundwater rising above the ground surface or entering below-ground spaces.

**Infrastructure-related flooding**:
Flooding caused or worsened by blocked culverts, overwhelmed drainage or failed defences. It can occur alongside other types of flooding.

### Historical data and accuracy

**Historical archive**:
A collection of past observations and forecasts as originally issued, allowing comparison of what was predicted with what was later observed.

**Flood extent**:
The area covered by floodwater at a given time or over the course of an event. An extent can be observed or modelled.

**Property-level detail**:
Geographical detail fine enough to distinguish individual buildings and nearby features. It does not establish how accurately flooding can be predicted at a particular property.

### Places and observations

**Location of interest**:
A place a user follows for local conditions, such as their home or workplace.

**Monitoring station**:
A site where measurements such as river level or rainfall are recorded over time.

**Station datum**:
The fixed reference height from which a **Monitoring station** measures river levels.

**River level**:
The height of the water surface relative to the **Station datum**.

**River discharge**:
The volume of water passing a river cross-section per unit of time, expressed in cubic metres per second.

**River-level trend**:
The direction and relative speed of change in **River level** over a stated period. A trend can be rapidly rising, rising, steady, falling or rapidly falling. Insufficient data means the trend cannot be determined.

**Rate of change**:
The change in **River level** divided by elapsed observation time, expressed in centimetres per hour.

**Water depth**:
The vertical distance from the riverbed or submerged ground to the water surface at a particular point.

**Water surface elevation**:
The height of the water surface relative to a shared reference such as mean sea level.

**Live conditions**:
The latest available observations and current official alerts and warnings. Individual observations can have different measurement times.

**Data freshness**:
How recent a reading is relative to its expected update interval, measured from the time of observation.

### Data provenance

These terms describe how a value was produced or what it represents. They do not rank reliability.

- **Measured** values come from direct observations.
- **Derived** values are calculated from known measurements.
- **Interpolated** values are estimated between known measurements in space or time.
- **Estimated** values rely on assumptions or indirect evidence.
- **Simulated** values come from a computational model.
- **Forecast** values describe predicted future conditions.

### Observation quality

**Observation quality**:
How reliable a measurement is for its intended use. A recent reading can still be suspect.

- **Valid** means the reading passed applicable checks.
- **Provisional** means the reading awaits provider verification.
- **Suspect** means the reading may be anomalous and needs investigation.
- **Invalid** means the reading is known to be unreliable.
- **Missing** means an expected observation is absent.

### Data freshness states

**Current**:
The latest observation is within its expected update interval.

**Delayed**:
An expected update has been missed, but the last observation is still recent enough to describe conditions.

**Stale**:
The last observation is too old to describe current conditions reliably.

**Unavailable**:
There is no usable observation for the measurement in question.

### Warnings and notifications

**Official flood alert or warning**:
A notice issued by the responsible authority, carrying that authority's classification.

**App-generated notification**:
A message triggered by a condition the user follows, such as a river level crossing a chosen threshold. It carries no official warning status.

**Conditions summary**:
An overview of local and upstream observations, trends and forecasts, including their quality and uncertainty.
