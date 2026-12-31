import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';

describe('marketplace manifest', function() {
    const root = path.resolve(__dirname, '../../..');
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'vss-extension.json'), 'utf8'));
    const task = JSON.parse(fs.readFileSync(path.join(root, 'Json2Variable/task.json'), 'utf8'));
    const repository = 'https://github.com/jeffpriz/vsts-json-to-variable';

    it('links to the privacy policy, repository, and support', function() {
        assert.strictEqual(manifest.links.privacypolicy.uri, `${repository}/blob/master/PRIVACY.md`);
        assert.strictEqual(manifest.links.repository.uri, repository);
        assert.strictEqual(manifest.links.support.uri, `${repository}/issues`);
        assert.match(fs.readFileSync(path.join(root, 'PRIVACY.md'), 'utf8'), /^# Privacy Policy$/m);
    });

    it('includes the license in marketplace content metadata', function() {
        assert.strictEqual(manifest.content.license.path, 'LICENSE');
    });

    it('keeps the task version in sync with the extension', function() {
        const { Major, Minor, Patch } = task.version;
        assert.strictEqual(`${Major}.${Minor}.${Patch}`, manifest.version);
    });
});
