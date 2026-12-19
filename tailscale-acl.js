{
	"tagOwners": {
		"tag:ai-connector": [
			"autogroup:member",
		],
	},
	"autoApprovers": {
		"routes": {
			"0.0.0.0/0": ["tag:ai-connector"],
			"::/0":      ["tag:ai-connector"],
		},
	},
	"acls": [
		{"action": "accept", "src": ["*"], "dst": ["*:*"]},
	],
	"nodeAttrs": [
		{
			"target": ["*"],
			"app": {
				"tailscale.com/app-connectors": [
					{
						"name":       "openai",
						"connectors": ["tag:ai-connector"],
						/*
						ChatGPT web / apps, OpenAI API and docs.
						*.oaiusercontent.com carries file uploads and generated files;
						without it text chat works but attachments fail.
						Note: ChatGPT Voice uses UDP 3478 to OpenAI IP ranges, which a
						domain-based app connector cannot route.
						Ref: https://help.openai.com/en/articles/9247338
						*/
						"domains": [
							"openai.com",
							"auth.openai.com",
							"*.openai.com",
							"chatgpt.com",
							"*.chatgpt.com",
							"chat.com",
							"*.chat.openai.com",
							"oaistatic.com",
							"*.oaistatic.com",
							"oaiusercontent.com",
							"*.oaiusercontent.com",
							"oaistatsig.com",
							"*.oaistatsig.com",
							"cdn.openaimerge.com",
							"*.chat.openai.com.cdn.cloudflare.net",
							"openai.com.cdn.cloudflare.net",
							"*.openai.com.cdn.cloudflare.net",
						],
					},
					{
						"name":       "google-ai",
						"connectors": ["tag:ai-connector"],
						"domains": [
							"aistudio.google.com",
							"ai.google.dev",
							"*.aiplatform.googleapis.com",
							"cloudresourcemanager.googleapis.com",
							"generativelanguage.googleapis.com",
						],
					},
					{
						"name":       "google-gemini",
						"connectors": ["tag:ai-connector"],
						/*
						Standalone Gemini web app (gemini.google.com + iOS app).
						Note: Google lifted the Hong Kong block, so this is no longer
						needed from HK. Kept as a separate entry for users in other
						regions that are still geo-restricted.
						*/
						"domains": [
							"gemini.google.com",
						],
					},
					{
						"name":       "notebook-lm",
						"connectors": ["tag:ai-connector"],
						"domains": [
							"notebooklm.google.com",
							"notebooklm.google",
						],
					},
					{
						"name":       "kiro",
						"connectors": ["tag:ai-connector"],
						/*
						Kiro IDE / CLI firewall allowlist.
						Ref: https://kiro.dev/docs/privacy-and-security/firewalls/
						*/
						"domains": [
							"kiro.dev",
							"*.kiro.dev",
							"q.us-east-1.amazonaws.com",
							"q.eu-central-1.amazonaws.com",
							"*.us-east-1.kiro.dev",
							"*.eu-central-1.kiro.dev",
						],
					},
					{
						"name":       "claude",
						"connectors": ["tag:ai-connector"],
						/*
						If you would like to use Claude / Anthropic services that are country allowlisted.
						Covers: claude.ai web app, Desktop app, API, CDN, static assets,
						artifacts (*.claudeusercontent.com), connector widgets
						(*.claudemcpcontent.com), voice mode (ElevenLabs TTS /
						Deepgram STT provider hosts), plus fraud/telemetry endpoints.
						Note: wildcard domains do not include the parent domain, so the
						apex entries (anthropic.com, claude.app) are listed separately.
						Ref: https://code.claude.com/docs/en/network-config
						*/
						"domains": [
							"claude.ai",
							"api.anthropic.com",
							"*.claude.ai",
							"anthropic.com",
							"*.anthropic.com",
							"claude.com",
							"*.claude.com",
							"claude.app",
							"*.claude.app",
							"*.claudeusercontent.com",
							"*.claudemcpcontent.com",
							"api.elevenlabs.io",
							"api.deepgram.com",
							"*.host.rtc.elevenlabs.io",
							"turn.rtc.elevenlabs.io",
							"livekit.rtc.elevenlabs.io",
							"*.siftscience.com",
							"public.api.prod.gcp.sift.com",
							"ocsp.edge.digicert.com",
							"o1158394.ingest.us.sentry.io",
							"e3913.cd.akamaiedge.net",
						],
						/* Voice mode media is WebRTC/TURN over UDP 3478 via
						   ElevenLabs' self-hosted LiveKit on GCP. TURN hosts are
						   ip-<a-b-c-d>.host.rtc.elevenlabs.io with ephemeral IPs:
						   ElevenLabs publishes no narrow IP range (only "any IP,
						   including goog.json"; the static 199.88.252.0/24 is
						   Enterprise SIP only), and the Claude app does not
						   resolve the TURN hostname via tailnet DNS, so domain
						   routes never learn. An explicit route is required.
						   Observed 2026-12-19: 34.186.249.240, in GCP us-east5
						   34.186.224.0/19, routed whole so TURN host rotation
						   within the region keeps working. If voice breaks,
						   capture the new TURN IP via an exit node and update. */
						"routes": ["34.186.224.0/19"],
					},
					{
						"name":       "groq",
						"connectors": ["tag:ai-connector"],
						"domains": [
							"groq.com",
							"*.groq.com",
						],
					},
					{
						"name":       "antigravity",
						"connectors": ["tag:ai-connector"],
						/*
						Google Antigravity agentic IDE/CLI.
						Note: Does not help if your account is marked to be geolocated in an unsupported country.
						*/
						"domains": [
							"antigravity.google",
							"*.antigravity.google",
							"oauth2.googleapis.com",
							"accounts.google.com",
							"antigravity.googleapis.com",
						],
					},

					{
						"name":       "apple-intelligence",
						"connectors": ["tag:ai-connector"],
/*
FIXME: Remove this line before copying into your "Access Controls" tab in tailscale.
This list is based on 
1. https://support.apple.com/en-us/101555#:~:text=Apple%20Intelligence%2C%20Siri%2C%20and%20Search
2. My own experience.
It still doesn't fully work well, refer to https://github.com/tailscale/tailscale/issues/13963.
*/
						"domains": [
							"*.itunes.apple.com",
							"*.icloud.apple.com",
							"*.apple.com",
							"*.icloud.com",
							"*.ls.apple.com",
							"*.g.aaplimg.com",
							"*.v.aaplimg.com",
							"*.apple-dns.net",
							"*.fe2.apple-dns.net",
							"*.mask.apple-dns.net",
							"*.idms-apple.com.akadns.net",
							"*.ls-apple.com.akadns.net",
							"*.itunes-apple.com.akadns.net",
							"apple-relay.fastly-edge.com",
							"apple-relay.cloudflare.com",
							"cp4.cloudflare.com",
							"guzzoni.apple.com",
							"*.smoot.apple.com",
						],
					},
					{
						"name":       "bedrock",
						"connectors": ["tag:ai-connector"],
/*
If you would like to use _SOME_ Amazon Bedrock models that are country allowlisted.

The `bedrock-runtime.*.amazonaws.com` hostname is used for inference,
while AWS also applies IP restriction via the control layer `bedrock.*.amazonaws.com` when you apply for model access
which is country restricted.

https://docs.aws.amazon.com/general/latest/gr/bedrock.html
*/
						"domains": [
							"bedrock.us-east-1.amazonaws.com",
							"bedrock-runtime.us-east-1.amazonaws.com",
							"bedrock.us-east-2.amazonaws.com",
							"bedrock-runtime.us-east-2.amazonaws.com",
							"bedrock.us-west-2.amazonaws.com",
							"bedrock-runtime.us-west-2.amazonaws.com",
							"bedrock.ap-south-1.amazonaws.com",
							"bedrock-runtime.ap-south-1.amazonaws.com",
							"bedrock.ap-northeast-1.amazonaws.com",
							"bedrock-runtime.ap-northeast-1.amazonaws.com",
							"bedrock.ap-northeast-2.amazonaws.com",
							"bedrock-runtime.ap-northeast-2.amazonaws.com",
							"bedrock.ap-northeast-3.amazonaws.com",
							"bedrock-runtime.ap-northeast-3.amazonaws.com",
							"bedrock.ap-southeast-1.amazonaws.com",
							"bedrock-runtime.ap-southeast-1.amazonaws.com",
							"bedrock.ap-southeast-2.amazonaws.com",
							"bedrock-runtime.ap-southeast-2.amazonaws.com",
							"bedrock.ca-central-1.amazonaws.com",
							"bedrock-runtime.ca-central-1.amazonaws.com",
							"bedrock.eu-central-1.amazonaws.com",
							"bedrock-runtime.eu-central-1.amazonaws.com",
							"bedrock.eu-west-1.amazonaws.com",
							"bedrock-runtime.eu-west-1.amazonaws.com",
							"bedrock.eu-west-2.amazonaws.com",
							"bedrock-runtime.eu-west-2.amazonaws.com",
							"bedrock.eu-west-3.amazonaws.com",
							"bedrock-runtime.eu-west-3.amazonaws.com",
							"bedrock.eu-north-1.amazonaws.com",
							"bedrock-runtime.eu-north-1.amazonaws.com"
						],
					},
				],
			},
		},
	],
}
