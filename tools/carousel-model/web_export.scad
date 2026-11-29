// World-frame part groups for the website 3D model. Copy into smart-med-dispenser-m2/cad/ to run (see README).
include <base/base_params.scad>
use <cassette/cassette_assembly.scad>
use <cassette/tray.scad>
use <cassette/tray_key.scad>
use <cassette/rotor.scad>
use <cassette/key.scad>
use <cassette/hub_cap.scad>
use <cassette/lid.scad>
use <cassette/shutter.scad>
use <cassette/knob.scad>
use <drive/drive_assembly.scad>
use <base/base_shell.scad>
use <base/bottom_plate.scad>
use <base/feet.scad>
use <base/grip_pads.scad>
use <base/deck.scad>
use <base/chute_funnel.scad>
use <base/chute_throat.scad>
use <base/sensor_holders.scad>
use <base/diverter.scad>
use <base/bay_tub.scad>
use <base/cup.scad>
use <base/bin_drawer.scad>
use <base/cassette_lock.scad>
use <base/console.scad>
use <base/electronics_plate.scad>
use <base/battery_bracket.scad>
use <base/rtc_cradle.scad>
PART = "shell";
if (PART == "shell") base_shell();
if (PART == "deck") deck();
if (PART == "tray") { cassette_tray(); tray_key(); }
if (PART == "rotor") cassette_rotor(0);
if (PART == "lid") cassette_lid();
if (PART == "shutter") { shutter_frame(); shutter(0); }
if (PART == "hub") { hub_cap(0); cassette_key(0, true); }
if (PART == "knob") travel_knob(cd_key_z(true, 0));
if (PART == "screen") console_tft();
if (PART == "button") console_button();
if (PART == "cup") cup();
if (PART == "drawer") { bin_drawer(0); bin_camlock(true, 0); }
if (PART == "feet") { feet(); grip_pads(); }
if (PART == "bottom") bottom_plate();
if (PART == "drive") drive_assembly(0);
if (PART == "chute") { chute_funnel(); chute_throat(); diverter(B_DIV_ANG, true); bay_tub(); sensor_holders(); }
if (PART == "electronics") { electronics_plate(true); battery_bracket(); rtc_cradle(); battery_dummy(); console_speaker_box(); console_speaker(); console_usb_bracket(); console_usbc(); console_mic_holder(); }
if (PART == "lock") cassette_lock(1, true);
