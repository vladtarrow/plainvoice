#!/usr/bin/env node
// Bundled into skills/plainvoice-de/scripts/check.mjs by the build script.
import { main } from '../cli';
import pack from '../packs/de';

main({ packs: [pack], fixed: 'de', prog: 'check.mjs' });
