import St from 'gi://St';
import Clutter from 'gi://Clutter';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

export default class FakeAirplaneModeExtension extends Extension {
    constructor(metadata) {
        super(metadata);
        this._indicator = null;
        this._networkIndicator = null;
    }

    enable() {
        // Create airplane mode indicator
        this._indicator = new PanelMenu.Button(0.0, 'Fake Airplane Mode', false);

        // Create airplane icon
        let icon = new St.Icon({
            icon_name: 'airplane-mode-symbolic',
            style_class: 'system-status-icon'
        });

        this._indicator.add_child(icon);

        // Add to panel
        Main.panel.addToStatusArea('fake-airplane-mode', this._indicator);

        // Hide the real network indicator
        this._hideNetworkIndicator();
    }

    _hideNetworkIndicator() {
        // Find and hide the network indicator
        let statusArea = Main.panel.statusArea;

        // Try different possible names for network indicator
        const networkNames = ['network', 'quickSettings'];

        for (let name of networkNames) {
            if (statusArea[name]) {
                this._networkIndicator = statusArea[name];
                this._networkIndicator.hide();
                break;
            }
        }

        // For GNOME 43+, hide network icon in quick settings
        if (Main.panel.statusArea.quickSettings) {
            try {
                let quickSettings = Main.panel.statusArea.quickSettings;
                let networkItem = quickSettings._network || quickSettings._rfkill;
                if (networkItem && networkItem._primaryIndicator) {
                    networkItem._primaryIndicator.hide();
                }
            } catch (e) {
                console.log('Could not hide network in quick settings:', e);
            }
        }
    }

    disable() {
        // Show the real network indicator again
        if (this._networkIndicator) {
            this._networkIndicator.show();

            // Restore network icon in quick settings
            if (Main.panel.statusArea.quickSettings) {
                try {
                    let quickSettings = Main.panel.statusArea.quickSettings;
                    let networkItem = quickSettings._network || quickSettings._rfkill;
                    if (networkItem && networkItem._primaryIndicator) {
                        networkItem._primaryIndicator.show();
                    }
                } catch (e) {
                    console.log('Could not restore network in quick settings:', e);
                }
            }
        }

        // Remove our fake indicator
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }

        this._networkIndicator = null;
    }
}
