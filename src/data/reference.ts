// The API reference, grouped by domain. Keep this in step with the request
// contract in zappi-api's documentation/api_reference.json.

import type { Domain, Field } from "./types";

const PER_MINUTE = (n: number) => `${n} requests per minute`;

const customerEmail: Field = {
  name: "customer_email",
  type: "string",
  required: true,
  description: "Email address of the customer the request is made on behalf of.",
};

const pagination: Field[] = [
  {
    name: "limit",
    type: "integer",
    description: "The number of results to return. Defaults to 100. See [Pagination](#pagination).",
  },
  {
    name: "cursor",
    type: "string",
    description: "The `next_cursor` from the previous page. See [Pagination](#pagination).",
  },
];

const orderMetadata: Field[] = [
  {
    name: "customer_hashed_email_address",
    type: "string",
    description:
      "SHA-256 hash of the customer's email address, hex encoded in lower case. For `name.surname@domain.com` it is `b3204d933a7eb98d6f7ed8dbab916a885692a6d78f6f67deb185710c7cd05cee`.",
  },
  {
    name: "deliverables_last_updated_at",
    type: "datetime | null",
    description: "ISO 8601 timestamp of the most recent generation of the order's deliverables.",
  },
  {
    name: "delivered_at",
    type: "datetime | null",
    description: "ISO 8601 timestamp of delivery: when fieldwork completed and the study closed.",
  },
];

const orderAttributes: Field[] = [
  { name: "id", type: "integer", description: "Unique identifier for the order." },
  { name: "title", type: "string", description: "The order's title." },
  {
    name: "status",
    type: "string",
    description: "Where the order is in its lifecycle.",
    values: ["configuration", "processing", "complete"],
  },
  { name: "product_id", type: "integer", description: "The [product](#products-object) the order is for." },
  { name: "country_code", type: "string", description: "The fieldwork country's ISO 3166-1 alpha-2 code." },
  {
    name: "teamspace_uuid",
    type: "string | null",
    description: "The [teamspace](#teamspaces-object) the order belongs to, or `null` if it belongs to none.",
  },
  {
    name: "visibility",
    type: "string",
    description: "Who can see the order. See [Visibility](#visibility).",
    values: ["private", "public"],
  },
  {
    name: "configure_url",
    type: "string",
    description: "Link to the order's configuration page on the Zappi platform.",
  },
  { name: "analyze_url", type: "string", description: "Link to the order's analysis page on the Zappi platform." },
  { name: "metadata", type: "object", description: "Extra data about the order.", children: orderMetadata },
];

const order = {
  id: 2,
  title: "Spring campaign concept test",
  status: "complete",
  product_id: 4,
  country_code: "US",
  teamspace_uuid: "3f2a9c1e-7b84-4d16-9c33-0a1e5d6f8b20",
  visibility: "public",
  configure_url: "https://subdomain.zappi.io/project_setup/zappi-concept-test/2/start_new_project",
  analyze_url: "https://subdomain.zappi.io/project_setup/zappi-concept-test/2/analyze_project",
  metadata: {
    customer_hashed_email_address: "b3204d933a7eb98d6f7ed8dbab916a885692a6d78f6f67deb185710c7cd05cee",
    deliverables_last_updated_at: "2026-03-30T11:46:15Z",
    delivered_at: "2026-03-29T00:00:00Z",
  },
};

const newOrder = {
  ...order,
  id: 4,
  title: "Summer campaign concept test",
  status: "configuration",
  configure_url: "https://subdomain.zappi.io/project_setup/zappi-concept-test/4/start_new_project",
  analyze_url: "https://subdomain.zappi.io/project_setup/zappi-concept-test/4/analyze_project",
  metadata: { ...order.metadata, deliverables_last_updated_at: null, delivered_at: null },
};

const s3 = (key: string) =>
  `https://s3.amazonaws.com/zappi.api-exports/production/2/${key}?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=3600&X-Amz-Signature=...`;

const product = { id: 2, name: "Zappi Concept Test", description: "Test early-stage concepts with consumers." };

const teamspace = { uuid: "3f2a9c1e-7b84-4d16-9c33-0a1e5d6f8b20", name: "Marketing", private: false };

const eventSubscription = {
  id: 1,
  event_type: "order_completed",
  callback_uri: "https://example.com/zappi/webhooks",
  order_id: 4,
};

const eventSubscriptionAttributes: Field[] = [
  { name: "id", type: "integer", description: "Unique identifier for the subscription." },
  {
    name: "event_type",
    type: "string",
    description: "The event to be notified about. See [Event types](#event-types).",
    values: ["order_completed"],
  },
  { name: "callback_uri", type: "string", description: "The URI Zappi sends the event to." },
  { name: "order_id", type: "integer", description: "The order the subscription watches." },
];

const visibilityField: Field = {
  name: "visibility",
  type: "string | null",
  description: "Who can see this deliverable. See [Visibility](#visibility).",
};

const score = (value: number, percentile: number) => ({ score: value, percentile });

const versions = { model: "v2", norm: "2026-09-23", weighting: "standard" };

const scoredAd = {
  id: "7c1e9a52-3f0b-4d8e-9a61-2b5f0c4e8d17",
  external_id: "cx-48213",
  brand: "Lysol",
  name: "Spring hero 15s",
  video_url: "https://cdn.example.com/ads/48213.mp4",
  platform: "tiktok",
  market: "US",
  status: "scored",
  created_at: "2026-12-15T09:12:44Z",
  scored_at: "2026-12-15T09:16:02Z",
  signal: {
    brand_impact: score(5, 81.4),
    measures: {
      emotional_resonance: score(5, 77.9),
      brand_connection: score(6, 88.2),
      persuasion: score(4, 61.0),
      ad_distinctiveness: score(5, 70.3),
      strength_of_emotion: score(3, 44.6),
      brand_difference: score(2, 30.1),
    },
    versions,
  },
  failure: null,
};

const newAd = { ...scoredAd, status: "scoring", scored_at: null, signal: null };

const scoreFields: Field[] = [
  { name: "score", type: "integer", description: "Whole number from 1 to 6. 5 to 6 is the top third." },
  {
    name: "percentile",
    type: "number",
    description: "0 to 100 against the norm for the ad's market and platform, to one decimal place.",
  },
];

const adSubmission: Field[] = [
  {
    name: "external_id",
    type: "string",
    required: true,
    description:
      "Your own ID for the ad, up to 255 characters, unique within the installation. Sending the same `external_id` again returns the existing ad and starts no new run.",
  },
  { name: "brand", type: "string", required: true, description: "The brand the ad is for." },
  { name: "name", type: "string", description: "A name for the ad, shown back unchanged." },
  {
    name: "video_url",
    type: "string",
    required: true,
    description: "A public `https` address of the video, with no credentials in it. Zappi downloads the video from here.",
  },
  {
    name: "platform",
    type: "string",
    required: true,
    description: "The platform the ad runs on.",
    values: ["facebook", "instagram", "tiktok"],
  },
  {
    name: "market",
    type: "string",
    required: true,
    description: "ISO 3166-1 alpha-2 code of a market that [List markets](#markets-list) shows.",
  },
];

const brandSignals: Domain = {
  id: "brand-signals",
  label: "Brand signals",
  description:
    "Send a video ad and get back its Brand Impact score from 1 to 6, and six measure scores, against the norm for its market and platform. Scoring takes a few minutes, so read the result with [Retrieve an ad](#ads-retrieve).",
  sections: [
    {
      kind: "object",
      id: "ads-object",
      title: "The Ad object",
      description: "An ad you sent for scoring. It carries `signal` once scored, or `failure` if scoring failed.",
      attributes: [
        { name: "id", type: "string", description: "Unique identifier for the ad." },
        ...adSubmission.map(({ required, ...field }) =>
          field.name === "name" ? { ...field, type: "string | null" } : field,
        ),
        {
          name: "status",
          type: "string",
          description: "Where the ad is. It only ever moves forward, and reaches `scored` or `failed` within 30 minutes.",
          values: ["scoring", "scored", "failed"],
        },
        { name: "created_at", type: "datetime", description: "ISO 8601 timestamp of when the ad was submitted." },
        { name: "scored_at", type: "datetime | null", description: "ISO 8601 timestamp of when the ad was scored." },
        {
          name: "signal",
          type: "object | null",
          description: "The scores, once `status` is `scored`. A score never changes once given.",
          children: [
            {
              name: "brand_impact",
              type: "object",
              description: "Brand Impact Signal: the weighted summary of the measures.",
              children: scoreFields,
            },
            {
              name: "measures",
              type: "object",
              description: "All six measures, each with a `score` and a `percentile`.",
              children: [
                "emotional_resonance",
                "brand_connection",
                "persuasion",
                "ad_distinctiveness",
                "strength_of_emotion",
                "brand_difference",
              ].map((name) => ({ name, type: "object", description: "", children: scoreFields })),
            },
            {
              name: "versions",
              type: "object",
              description: "What produced the scores. See [Scores and versions](#brand-signals-scores).",
              children: [
                { name: "model", type: "string", description: "The Amp AI model generation." },
                { name: "norm", type: "string", description: "The norm the ad was scored against." },
                { name: "weighting", type: "string", description: "How the measures make up Brand Impact." },
              ],
            },
          ],
        },
        {
          name: "failure",
          type: "object | null",
          description: "Why scoring failed, when `status` is `failed`.",
          children: [
            {
              name: "code",
              type: "string",
              description: "What went wrong.",
              values: ["video_unavailable", "timed_out", "scoring_failed"],
            },
            { name: "message", type: "string", description: "The same, in words." },
          ],
        },
      ],
      example: scoredAd,
    },
    {
      kind: "endpoint",
      id: "ads-create",
      title: "Submit an ad",
      method: "POST",
      path: "/ads",
      description: "Sends a video ad for scoring. The ad is checked at once; scoring follows in a few minutes.",
      scope: "write_ads",
      rateLimit: PER_MINUTE(5),
      callouts: [
        {
          type: "note",
          text: "A refused ad gets a `422` with error `1071` (not a public `https` link), `1072` (platform not supported) or `1073` (market not enabled). A refused ad is not stored.",
        },
      ],
      bodyParams: adSubmission,
      returns: "The new [Ad object](#ads-object) in status `scoring`, with a `202` status.",
      request: {
        method: "POST",
        path: "/ads",
        body: {
          external_id: "cx-48213",
          brand: "Lysol",
          name: "Spring hero 15s",
          video_url: "https://cdn.example.com/ads/48213.mp4",
          platform: "tiktok",
          market: "US",
        },
      },
      response: { status: 202, body: newAd },
    },
    {
      kind: "endpoint",
      id: "ads-retrieve",
      title: "Retrieve an ad",
      method: "GET",
      path: "/ads/{id}",
      description: "Returns one ad and, once scored, its signal. Poll no more than once a minute per ad.",
      scope: "read_ads",
      rateLimit: PER_MINUTE(120),
      pathParams: [{ name: "id", type: "string", required: true, description: "The ad's ID." }],
      returns: "An [Ad object](#ads-object).",
      request: { method: "GET", path: `/ads/${scoredAd.id}` },
      response: { status: 200, body: scoredAd },
    },
    {
      kind: "endpoint",
      id: "ads-list",
      title: "List ads",
      method: "GET",
      path: "/ads",
      description: "Returns the installation's ads, newest first.",
      scope: "read_ads",
      rateLimit: PER_MINUTE(120),
      queryParams: [
        { name: "status", type: "string", description: "Only ads in this status.", values: ["scoring", "scored", "failed"] },
        { name: "external_id", type: "string", description: "Only the ad with this `external_id`." },
        { name: "created_after", type: "datetime", description: "Only ads submitted after this ISO 8601 time." },
        ...pagination,
      ],
      returns: "A page of [Ad objects](#ads-object) and the `next_cursor` for the following page.",
      request: { method: "GET", path: "/ads", query: { status: "scored" } },
      response: { status: 200, body: { ads: [scoredAd], next_cursor: null } },
    },
    {
      kind: "endpoint",
      id: "markets-list",
      title: "List markets",
      method: "GET",
      path: "/markets",
      description: "Returns the markets and platforms that can be scored now, and the versions new ads are scored with.",
      scope: "read_markets",
      rateLimit: PER_MINUTE(120),
      returns: "The `markets` and the current `versions`.",
      responseFields: [
        {
          name: "markets",
          type: "array",
          description: "Each market that can be scored.",
          children: [
            { name: "code", type: "string", description: "ISO 3166-1 alpha-2 code, to send as `market`." },
            { name: "name", type: "string", description: "The country's name." },
            { name: "platforms", type: "string[]", description: "The platforms that can be scored there." },
          ],
        },
        { name: "versions", type: "object", description: "The versions new ads are scored with." },
      ],
      request: { method: "GET", path: "/markets" },
      response: {
        status: 200,
        body: {
          markets: [{ code: "US", name: "United States", platforms: ["facebook", "instagram", "tiktok"] }],
          versions,
        },
      },
    },
    { kind: "guide", id: "brand-signals-scores" },
  ],
};

export const domains: Domain[] = [
  {
    id: "access-tokens",
    label: "Access tokens",
    description: "Exchange your client credentials for an access token, and look up the installation a token is for.",
    sections: [
      {
        kind: "endpoint",
        id: "public-integrations-authorize",
        title: "Get an access token",
        method: "POST",
        path: "/public_integrations/authorize",
        description:
          "Exchanges your client ID and secret for an access token, using HTTP Basic authentication. Send the token as a Bearer token on every other request. See [Authentication](#authentication).",
        rateLimit: "1 request per 5 minutes",
        returns:
          "An access token, its type and its lifetime in seconds. Request a new token when it expires; until then, reuse it.",
        request: { method: "POST", path: "/public_integrations/authorize", auth: "basic" },
        response: {
          status: 200,
          body: { access_token: "eyJraWQiOiJ...", token_type: "Bearer", expires_in: 86400 },
        },
      },
      {
        kind: "endpoint",
        id: "public-integrations-identity",
        title: "Retrieve the installation",
        method: "GET",
        path: "/public_integrations/identity",
        description: "Returns details of the installation the request is made for.",
        rateLimit: PER_MINUTE(60),
        returns:
          "Your integration's `client_id`, the `installation_uuid`, and the `subdomain_url` of the customer group that installed it.",
        request: { method: "GET", path: "/public_integrations/identity" },
        response: {
          status: 200,
          body: {
            client_id: "4b8hv3k2l9q1mn7c5s6d0f2g8a",
            installation_uuid: "d7c1e2a4-5b6f-4c3d-8e9a-0b1c2d3e4f5a",
            subdomain_url: "https://subdomain.zappi.io",
          },
        },
      },
    ],
  },
  {
    id: "orders",
    label: "Orders",
    description: "An order is a research study a customer runs on the Zappi platform.",
    sections: [
      {
        kind: "object",
        id: "orders-object",
        title: "The Order object",
        description: "An order is a research study for a product, owned by a customer in the customer group.",
        attributes: orderAttributes,
        example: order,
      },
      {
        kind: "endpoint",
        id: "orders-create",
        title: "Create an order",
        method: "POST",
        path: "/orders",
        description:
          "Creates an unconfigured order for a customer. The customer finishes setting it up on the Zappi platform at `configure_url`.",
        scope: "write_orders",
        rateLimit: PER_MINUTE(5),
        bodyWrapper: "order",
        bodyParams: [
          { name: "product_id", type: "integer", required: true, description: "The [product](#products-list) to order." },
          { name: "title", type: "string", required: true, description: "A title for the order." },
          {
            name: "customer_email",
            type: "string",
            required: true,
            description: "Email address of the customer the order is created for.",
          },
        ],
        returns: "The new [Order object](#orders-object), with a `201` status.",
        request: {
          method: "POST",
          path: "/orders",
          body: {
            order: { product_id: 4, title: "Summer campaign concept test", customer_email: "name@domain.com" },
          },
        },
        response: { status: 201, body: { order: newOrder } },
      },
      {
        kind: "endpoint",
        id: "orders-list",
        title: "List orders",
        method: "GET",
        path: "/orders",
        description: "Returns the orders the customer can see in the customer group.",
        scope: "read_orders",
        rateLimit: PER_MINUTE(60),
        queryParams: [
          customerEmail,
          {
            name: "teamspace_uuid",
            type: "string",
            description:
              "Return only orders in this [teamspace](#teamspaces-list). Responds with a `404` if the teamspace doesn't exist or the customer isn't a member of it.",
          },
          ...pagination,
        ],
        returns: "A page of [Order objects](#orders-object) and the `next_cursor` for the following page.",
        request: { method: "GET", path: "/orders", query: { customer_email: "name@domain.com", limit: "2" } },
        response: {
          status: 200,
          body: { orders: [order, newOrder], next_cursor: 5 },
        },
      },
      {
        kind: "endpoint",
        id: "orders-retrieve",
        title: "Retrieve an order",
        method: "GET",
        path: "/orders/{id}",
        description: "Returns a single order.",
        scope: "read_orders",
        rateLimit: PER_MINUTE(60),
        pathParams: [{ name: "id", type: "integer", required: true, description: "The order's ID." }],
        queryParams: [customerEmail],
        returns: "An [Order object](#orders-object). Responds with a `404` if the order doesn't exist.",
        request: { method: "GET", path: "/orders/2", query: { customer_email: "name@domain.com" } },
        response: { status: 200, body: { order } },
      },
      {
        kind: "endpoint",
        id: "orders-deliverables",
        title: "Retrieve an order's deliverables",
        method: "GET",
        path: "/orders/{id}/deliverables",
        description:
          "Returns download links for an order's deliverables. They're ready once the [`order_completed`](#event-types) event fires; before then `deliverables` is an empty object.",
        scope: "read_orders",
        rateLimit: PER_MINUTE(60),
        callouts: [
          {
            type: "note",
            text: "Download links are pre-signed and expire after an hour. Fetch fresh links rather than storing them.",
          },
          {
            type: "warning",
            text: "The structure and content of deliverable files may change at Zappi's discretion. Bear this in mind if you parse them automatically.",
          },
        ],
        pathParams: [{ name: "id", type: "integer", required: true, description: "The order's ID." }],
        queryParams: [
          {
            name: "customer_email",
            type: "string",
            description:
              "Email address of the customer the request is made on behalf of. Required for a `private` order, which only returns deliverables to a customer who can see it; without it the request responds with a `404`. Optional for a `public` order. See [Visibility](#visibility).",
          },
        ],
        returns:
          "A `deliverables` object. Each deliverable has a `visibility` and a link for every format available; formats that don't exist for the order are left out. Responds with a `404` if the order doesn't exist or the customer can't see it.",
        responseFields: [
          {
            name: "report",
            type: "object",
            description: "The full report with analysis.",
            children: [
              { name: "pdf", type: "string", description: "Link to the PDF report." },
              { name: "pptx", type: "string", description: "Link to the PowerPoint report." },
              { name: "xlsx", type: "string", description: "Link to the Excel report." },
              visibilityField,
            ],
          },
          {
            name: "survey_questionnaires",
            type: "object",
            description: "The survey questionnaires.",
            children: [
              { name: "pdf", type: "string[]", description: "Links to each questionnaire as a PDF." },
              visibilityField,
            ],
          },
          {
            name: "survey_respondent_data",
            type: "object",
            description: "The raw respondent data.",
            children: [
              { name: "csv", type: "string", description: "Link to the data as CSV." },
              { name: "sav", type: "string", description: "Link to the data as an SPSS file." },
              visibilityField,
            ],
          },
          {
            name: "survey_metadata",
            type: "object",
            description: "The survey metadata.",
            children: [{ name: "xlsx", type: "string", description: "Link to the metadata as Excel." }, visibilityField],
          },
        ],
        request: { method: "GET", path: "/orders/2/deliverables", query: { customer_email: "name@domain.com" } },
        response: {
          status: 200,
          body: {
            deliverables: {
              report: {
                pdf: s3("report_2.pdf"),
                pptx: s3("report_2.pptx"),
                xlsx: s3("report_2.xlsx"),
                visibility: "public",
              },
              survey_questionnaires: { pdf: [s3("survey_questionnaire_1_2.pdf")], visibility: "private" },
              survey_respondent_data: {
                csv: s3("survey_respondent_data_2.csv"),
                sav: s3("survey_respondent_data_2.sav"),
                visibility: "public",
              },
              survey_metadata: { xlsx: s3("survey_metadata_2.xlsx"), visibility: "public" },
            },
          },
        },
      },
    ],
  },
  {
    id: "products",
    label: "Products",
    description: "The Zappi products a customer group can order.",
    sections: [
      {
        kind: "object",
        id: "products-object",
        title: "The Product object",
        description: "A product is a type of research study, such as a concept or ad test.",
        attributes: [
          { name: "id", type: "integer", description: "Unique identifier for the product. Use it to create an order." },
          { name: "name", type: "string", description: "The product's name." },
          { name: "description", type: "string", description: "A short description of the product." },
        ],
        example: product,
      },
      {
        kind: "endpoint",
        id: "products-list",
        title: "List products",
        method: "GET",
        path: "/products",
        description: "Returns the products available to the customer group.",
        scope: "read_products",
        rateLimit: PER_MINUTE(60),
        queryParams: pagination,
        returns: "A page of [Product objects](#products-object) and the `next_cursor` for the following page.",
        request: { method: "GET", path: "/products" },
        response: {
          status: 200,
          body: {
            products: [product, { id: 3, name: "Zappi Ad Test", description: "Test video ads before they air." }],
            next_cursor: null,
          },
        },
      },
    ],
  },
  {
    id: "teamspaces",
    label: "Teamspaces",
    description: "Teamspaces group a customer group's orders by team.",
    sections: [
      {
        kind: "object",
        id: "teamspaces-object",
        title: "The Teamspace object",
        description: "A teamspace is a space within the customer group where a team keeps its orders.",
        attributes: [
          { name: "uuid", type: "string", description: "Unique identifier for the teamspace." },
          { name: "name", type: "string", description: "The teamspace's name." },
          {
            name: "private",
            type: "boolean",
            description: "`true` if the teamspace is private, `false` if it's shared with the whole organisation.",
          },
        ],
        example: teamspace,
      },
      {
        kind: "endpoint",
        id: "teamspaces-list",
        title: "List teamspaces",
        method: "GET",
        path: "/teamspaces",
        description: "Returns the teamspaces the customer belongs to in the customer group.",
        scope: "read_teamspaces",
        rateLimit: PER_MINUTE(60),
        queryParams: [customerEmail, ...pagination],
        returns: "A page of [Teamspace objects](#teamspaces-object) and the `next_cursor` for the following page.",
        request: { method: "GET", path: "/teamspaces", query: { customer_email: "name@domain.com" } },
        response: {
          status: 200,
          body: {
            teamspaces: [teamspace, { uuid: "9c5b94b1-35ad-49bb-b118-8e8fc24abf80", name: "Innovation", private: true }],
            next_cursor: null,
          },
        },
      },
    ],
  },
  {
    id: "webhooks",
    label: "Webhooks",
    description: "Subscribe to events to have Zappi notify your server when they happen.",
    sections: [
      {
        kind: "object",
        id: "event-subscriptions-object",
        title: "The Event Subscription object",
        description: "An event subscription asks Zappi to send an event about an order to your `callback_uri`.",
        attributes: eventSubscriptionAttributes,
        example: eventSubscription,
      },
      {
        kind: "endpoint",
        id: "event-subscriptions-create",
        title: "Create an event subscription",
        method: "POST",
        path: "/event_subscriptions",
        description: "Subscribes to an event for an order.",
        scope: "write_event_subscriptions",
        rateLimit: PER_MINUTE(5),
        callouts: [
          {
            type: "note",
            text: "You can only subscribe while the order's status is `configuration`, and the `callback_uri` host must be on your integration's allowlist. Otherwise the request fails with error `1021`.",
          },
        ],
        bodyWrapper: "event_subscription",
        bodyParams: [
          {
            name: "event_type",
            type: "string",
            required: true,
            description: "The event to subscribe to.",
            values: ["order_completed"],
          },
          {
            name: "callback_uri",
            type: "string",
            required: true,
            description: "An `http` or `https` URI to send the event to. Its host must be on your integration's allowlist.",
          },
          { name: "order_id", type: "integer", required: true, description: "The order to watch." },
        ],
        returns: "The new [Event Subscription object](#event-subscriptions-object), with a `201` status.",
        request: {
          method: "POST",
          path: "/event_subscriptions",
          body: {
            event_subscription: {
              event_type: "order_completed",
              callback_uri: "https://example.com/zappi/webhooks",
              order_id: 4,
            },
          },
        },
        response: { status: 201, body: { event_subscription: eventSubscription } },
      },
      {
        kind: "endpoint",
        id: "event-subscriptions-list",
        title: "List event subscriptions",
        method: "GET",
        path: "/event_subscriptions",
        description: "Returns your event subscriptions for the installation, newest first.",
        scope: "read_event_subscriptions",
        rateLimit: PER_MINUTE(60),
        queryParams: [
          {
            name: "limit",
            type: "integer",
            description: "The number of results to return, from 1 to 500. Defaults to 100.",
          },
          pagination[1],
        ],
        returns:
          "A page of [Event Subscription objects](#event-subscriptions-object) and the `next_cursor` for the following page.",
        request: { method: "GET", path: "/event_subscriptions" },
        response: { status: 200, body: { event_subscriptions: [eventSubscription], next_cursor: null } },
      },
      {
        kind: "endpoint",
        id: "event-subscriptions-retrieve",
        title: "Retrieve an event subscription",
        method: "GET",
        path: "/event_subscriptions/{id}",
        description: "Returns a single event subscription.",
        scope: "read_event_subscriptions",
        rateLimit: PER_MINUTE(60),
        pathParams: [{ name: "id", type: "integer", required: true, description: "The subscription's ID." }],
        returns: "An [Event Subscription object](#event-subscriptions-object).",
        request: { method: "GET", path: "/event_subscriptions/1" },
        response: { status: 200, body: { event_subscription: eventSubscription } },
      },
      {
        kind: "endpoint",
        id: "event-subscriptions-delete",
        title: "Delete an event subscription",
        method: "DELETE",
        path: "/event_subscriptions/{id}",
        description: "Deletes an event subscription. Zappi stops sending its events.",
        scope: "write_event_subscriptions",
        rateLimit: PER_MINUTE(60),
        pathParams: [{ name: "id", type: "integer", required: true, description: "The subscription's ID." }],
        returns: "An empty response with a `204` status.",
        request: { method: "DELETE", path: "/event_subscriptions/1" },
        response: { status: 204, body: null },
      },
      { kind: "guide", id: "event-types" },
      { kind: "guide", id: "webhook-security" },
    ],
  },
  // Hidden until launch: built only when PUBLIC_BRAND_SIGNALS is "true".
  ...(import.meta.env.PUBLIC_BRAND_SIGNALS === "true" ? [brandSignals] : []),
];
