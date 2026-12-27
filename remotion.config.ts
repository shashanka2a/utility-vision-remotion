import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
Config.setOverwriteOutput(true);
// Enforce consistent Rec.709 color output for Safari, QuickTime, LinkedIn, and Instagram
Config.setColorSpace('bt709');
