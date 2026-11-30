#!/usr/bin/env node
// Bundled into skills/plainvoice-es/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/es';

main({ packs: [pack], fixed: 'es', prog: 'check.mjs' });
