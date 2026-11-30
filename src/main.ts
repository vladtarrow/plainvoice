#!/usr/bin/env node
// Bundled into dist/plainvoice.mjs by the build script.
import { main } from './cli';
import { PACKS } from './packs/index';

main({ packs: PACKS, prog: 'plainvoice' });
