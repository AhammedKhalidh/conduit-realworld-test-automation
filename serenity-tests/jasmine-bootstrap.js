require('ts-node/register');
require('tsconfig-paths/register');

const { configure } = require('@serenity-js/core');
const { Duration } = require('@serenity-js/core');
const serenityReporterForJasmine = require('@serenity-js/jasmine').default;
const { crew } = require('./serenity.conf');
const { ConduitCast } = require('./src/screenplay/actors/Actors');

// Web flows routinely exceed Jasmine's default 5s timeout on CI and local
// machines; keep this configurable and use a safer default.
jasmine.DEFAULT_TIMEOUT_INTERVAL = Number(process.env.JASMINE_TIMEOUT_MS || 30000);

// Launch the browser once before the suite and register the Cast so that
// individual specs never need to wire abilities inline.
let castSetupDone = false;

beforeAll(async () => {
	if (castSetupDone) return;
	const cast = await ConduitCast.launch();
	configure({
		crew,
		actors: cast,
		interactionTimeout: Duration.ofSeconds(Number(process.env.SERENITY_INTERACTION_TIMEOUT_SECONDS || 30)),
	});
	castSetupDone = true;
});

jasmine.getEnv().addReporter(
	serenityReporterForJasmine({ specDirectory: 'src/spec' })
);
