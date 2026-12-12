import { ModalFormData, MessageFormData, ActionFormData } from "@minecraft/server-ui";
import { world, system } from "@minecraft/server";
import { generateHexString } from "../libs.js";

let colorNames = ["§0Black", "§1Dark Blue", "§2Dark Green", "§3Dark Aqua", "§4Dark Red", "§5Purple", "§6Orange", "§8Gray", "§9Blue", "§aGreen", "§bAqua", "§cRed", "§dPink", "§eYellow", "§fWhite", "§gMinecoin Gold", "§hQuartz", "§iIron", "§jNetherite", "§mRedstone", "§nCopper", "§pGold", "§qEmerald", "§sDiamond", "§tLapis", "§uAmethyst", "§vResin"];
let colorIds = ["§0", "§1", "§2", "§3", "§4", "§5", "§6", "§8", "§9", "§a", "§b", "§c", "§d", "§e", "§f", "§g", "§h", "§i", "§j", "§m", "§n", "§p", "§q", "§s", "§t", "§u", "§v"];

export function runSimpleCommand(cmd) {
    return world.getDimension("overworld").runCommand(cmd);
}

export function dashboardUI(player, item){
    let form = new ActionFormData();
    form.title("Railway Dashboard");
    form.button("Stations", "textures/mtrgui/stations");
    form.button("Routes", "textures/mtrgui/routes");
    form.button("Depots", "textures/mtrgui/depots");
    form.button("Options", "textures/mtrgui/options");
    form.show(player).then(r => {
	if (r.selection == 0) {
	    stationsUI(player, item);
	}
	if (r.selection == 1) {
	    routesUI(player, item);
	}
	if (r.selection == 2) {
	    depotsUI(player, item);
	}
	if (r.selection == 3) {
	    optionsUI(player, item);
	}
    });
}

export function stationMenu(player, item, station) {
    let form = new ActionFormData();
    form.title(colorIds[world.getDynamicProperty("mtrs" + station + "_color")] + world.getDynamicProperty("mtrs" + station + "_name").replaceAll("|", " "));
    form.button("Back", "textures/mtrgui/back");
    form.button("Edit Station");
    form.button("Manage Platforms");
    form.button("§cDelete");
    form.show(player).then(r => {
	if (r.selection == 0) {
	    stationsUI(player, item);
	}
	if (r.selection == 1) {
	    editStation(player, item, station);
	}
	if (r.selection == 2) {
	    player.sendMessage("Coming soon!");
	}
	if (r.selection == 3) {
	    deleteConfirmation(player, item, "station", station);
	}
    });
}

export function routeMenu(player, item, route) {
    let form = new ActionFormData();
    form.title(colorIds[world.getDynamicProperty("mtrr" + route + "_color")] + world.getDynamicProperty("mtrr" + route + "_name").replaceAll("|", " "));
    form.button("Back", "textures/mtrgui/back");
    form.button("Edit Route");
    form.button("Manage Platforms");
    form.button("§cDelete");
    form.show(player).then(r => {
	if (r.selection == 0) {
	    routesUI(player, item);
	}
	if (r.selection == 1) {
	    editRoute(player, item, route);
	}
	if (r.selection == 2) {
	    player.sendMessage("Coming soon!");
	}
	if (r.selection == 3) {
	    deleteConfirmation(player, item, "route", route);
	}
    });
}

export function depotMenu(player, item, depot) {
    let form = new ActionFormData();
    form.title(colorIds[world.getDynamicProperty("mtrd" + depot + "_color")] + world.getDynamicProperty("mtrd" + depot + "_name").replaceAll("|", " "));
    form.button("Back", "textures/mtrgui/back");
    form.button("Edit Depot");
    form.button("Manage Sidings");
    form.button("§cDelete");
    form.show(player).then(r => {
	if (r.selection == 0) {
	    depotsUI(player, item);
	}
	if (r.selection == 1) {
	    editDepot(player, item, depot);
	}
	if (r.selection == 2) {
	    player.sendMessage("Coming soon!");
	}
	if (r.selection == 3) {
	    deleteConfirmation(player, item, "depot", depot);
	}
    });
}

export function deleteConfirmation(player, item, type, id) {
    let form = new MessageFormData();
    if (type == "station") {
	form.title("Delete Station?");
	form.body("Are you sure you want to delete the station " + colorIds[world.getDynamicProperty("mtrs" + id + "_color")] + world.getDynamicProperty("mtrs" + id + "_name").replaceAll("|", " ") + "§r?");
    }
    if (type == "route") {
	form.title("Delete Route?");
	form.body("Are you sure you want to delete the route " + colorIds[world.getDynamicProperty("mtrr" + id + "_color")] + world.getDynamicProperty("mtrr" + id + "_name").replaceAll("|", " ") + "§r?");
    }
    if (type == "depot") {
	form.title("Delete Depot?");
	form.body("Are you sure you want to delete the depot " + colorIds[world.getDynamicProperty("mtrd" + id + "_color")] + world.getDynamicProperty("mtrd" + id + "_name").replaceAll("|", " ") + "§r?");
    }
    form.button1("Cancel");
    form.button2("Delete");
    form.show(player)
    .then((r) => {
        if (type == "station") {
	    if (r.selection == 1) {
		var stationsJSON = JSON.parse(world.getDynamicProperty("mtr_stations"));
		stationsJSON = stationsJSON.filter(item => item !== id);
		world.setDynamicProperty("mtr_stations", JSON.stringify(stationsJSON));
		player.sendMessage("Station deleted successfully");
	    }
	    stationsUI(player, item);
	}
        if (type == "route") {
	    if (r.selection == 1) {
		var routesJSON = JSON.parse(world.getDynamicProperty("mtr_routes"));
		routesJSON = routesJSON.filter(item => item !== id);
		world.setDynamicProperty("mtr_routes", JSON.stringify(routesJSON));
		player.sendMessage("Route deleted successfully");
	    }
	    routesUI(player, item);
	}
        if (type == "depot") {
	    if (r.selection == 1) {
		var depotsJSON = JSON.parse(world.getDynamicProperty("mtr_depots"));
		depotsJSON = depotsJSON.filter(item => item !== id);
		world.setDynamicProperty("mtr_depots", JSON.stringify(depotsJSON));
		player.sendMessage("Depot deleted successfully");
	    }
	    depotsUI(player, item);
	}
    })
}

export function optionsUI(player, item){
    let form = new ModalFormData();
    form.title("Options");
    form.toggle("Show chat announcements", world.getDynamicProperty("mtro_chat"));
    form.dropdown("Sign display mode", ["Default", "Non-CJK", "CJK only"], world.getDynamicProperty("mtro_signs"));
    form.show(player).then(r => {
	world.setDynamicProperty("mtro_chat", r.formValues[0]);
	world.setDynamicProperty("mtro_signs", r.formValues[1]);
	dashboardUI(player, item);
    });
}

export function stationsUI(player, item){
    let stationsProperty = world.getDynamicProperty("mtr_stations");
    var stationsJSON;
    if (typeof stationsProperty === "string") {
	stationsJSON = JSON.parse(world.getDynamicProperty("mtr_stations"));
    } else {
	stationsJSON = [];
    }
    let form = new ActionFormData();
    form.title("Stations");
    form.button("Back", "textures/mtrgui/back");
    form.button("New Station", "textures/mtrgui/new_station");
    for (let i = 0; i < stationsJSON.length; i++) {
	form.button(colorIds[world.getDynamicProperty("mtrs" + stationsJSON[i] + "_color")] + world.getDynamicProperty("mtrs" + stationsJSON[i] + "_name").replaceAll("|", " "));
    }
    form.show(player).then(r => {
	if (r.selection == 0) {
	    dashboardUI(player, item);
	}
	if (r.selection == 1) {
	    editStation(player, item, false);
	}
	if (r.selection >= 2) {
	    stationMenu(player, item, stationsJSON[r.selection - 2]);
	}
    });
}

export function routesUI(player, item){
    let routesProperty = world.getDynamicProperty("mtr_routes");
    var routesJSON;
    if (typeof routesProperty === "string") {
	routesJSON = JSON.parse(world.getDynamicProperty("mtr_routes"));
    } else {
	routesJSON = [];
    }
    let form = new ActionFormData();
    form.title("Routes");
    form.button("Back", "textures/mtrgui/back");
    form.button("New Route", "textures/mtrgui/new_route");
    for (let i = 0; i < routesJSON.length; i++) {
	form.button(colorIds[world.getDynamicProperty("mtrr" + routesJSON[i] + "_color")] + world.getDynamicProperty("mtrr" + routesJSON[i] + "_name").replaceAll("|", " "));
    }
    form.show(player).then(r => {
	if (r.selection == 0) {
	    dashboardUI(player, item);
	}
	if (r.selection == 1) {
	    editRoute(player, item, false);
	}
	if (r.selection >= 2) {
	    routeMenu(player, item, routesJSON[r.selection - 2]);
	}
    });
}

export function depotsUI(player, item){
    let depotsProperty = world.getDynamicProperty("mtr_depots");
    var depotsJSON;
    if (typeof depotsProperty === "string") {
	depotsJSON = JSON.parse(world.getDynamicProperty("mtr_depots"));
    } else {
	depotsJSON = [];
    }
    let form = new ActionFormData();
    form.title("Depots");
    form.button("Back", "textures/mtrgui/back");
    form.button("New Depot", "textures/mtrgui/new_depot");
    for (let i = 0; i < depotsJSON.length; i++) {
	form.button(colorIds[world.getDynamicProperty("mtrd" + depotsJSON[i] + "_color")] + world.getDynamicProperty("mtrd" + depotsJSON[i] + "_name").replaceAll("|", " "));
    }
    form.show(player).then(r => {
	if (r.selection == 0) {
	    dashboardUI(player, item);
	}
	if (r.selection == 1) {
	    editDepot(player, item, false);
	}
	if (r.selection >= 2) {
	    depotMenu(player, item, depotsJSON[r.selection - 2]);
	}
    });
}

export function editRoute(player, item, route){
    let form = new ModalFormData();
    if (route) {
	form.title("Edit Route");
	form.textField("Route Name", "name||variant", world.getDynamicProperty("mtrr" + route + "_name"));
	form.dropdown("Route Color", colorNames, world.getDynamicProperty("mtrr" + route + "_color"));
	form.textField("Route Number", "Route Number", world.getDynamicProperty("mtrr" + route + "_route"));
	form.dropdown("Route Layer", ["Default", "Light Rail", "High Speed", "Bus"], world.getDynamicProperty("mtrr" + route + "_layer"));
	form.dropdown("Route Type", ["Standard", "Clockwise", "Counterclockwise"], world.getDynamicProperty("mtrr" + route + "_type"));
	form.submitButton("Save");
    } else {
	form.title("Create Route");
	form.textField("Route Name", "name||variant");
	form.dropdown("Route Color", colorNames);
	form.textField("Route Number", "Route Number");
	form.dropdown("Route Layer", ["Default", "Light Rail", "High Speed", "Bus"]);
	form.dropdown("Route Type", ["Standard", "Clockwise", "Counterclockwise"]);
	form.submitButton("Create");
    }
    form.show(player).then(r => {
	var routesJSON;
	if (typeof world.getDynamicProperty("mtr_routes") === "string") {
	    routesJSON = JSON.parse(world.getDynamicProperty("mtr_routes"));
	} else {
	    routesJSON = [];
	}
	if (r.formValues[0]) {
	if (route) {
	    world.setDynamicProperty("mtrr" + route + "_name", r.formValues[0]);
	    world.setDynamicProperty("mtrr" + route + "_color", r.formValues[1]);
	    world.setDynamicProperty("mtrr" + route + "_route", r.formValues[2]);
	    world.setDynamicProperty("mtrr" + route + "_layer", r.formValues[3]);
	    world.setDynamicProperty("mtrr" + route + "_type", r.formValues[4]);
	} else {
	    let hexString = generateHexString(6);
	    world.setDynamicProperty("mtrr" + hexString + "_name", r.formValues[0]);
	    world.setDynamicProperty("mtrr" + hexString + "_color", r.formValues[1]);
	    world.setDynamicProperty("mtrr" + hexString + "_route", r.formValues[2]);
	    world.setDynamicProperty("mtrr" + hexString + "_layer", r.formValues[3]);
	    world.setDynamicProperty("mtrr" + hexString + "_type", r.formValues[4]);
	    routesJSON.push(hexString);
	    world.setDynamicProperty("mtr_routes", JSON.stringify(routesJSON));
	}
	}

	routesUI(player, item);
    });
}

export function editStation(player, item, station){
    let form = new ModalFormData();
    if (station) {
	form.title("Edit Station");
	form.textField("Station Name", "Station Name", world.getDynamicProperty("mtrs" + station + "_name"));
	form.dropdown("Station Color", colorNames, world.getDynamicProperty("mtrs" + station + "_color"));
	form.textField("Fare Zone", "Fare Zone", world.getDynamicProperty("mtrs" + station + "_zone").toString());
	form.textField("X1", "First X-Position", world.getDynamicProperty("mtrs" + station + "_x1").toString());
	form.textField("Z1", "First Z-Position", world.getDynamicProperty("mtrs" + station + "_z1").toString());
	form.textField("X2", "Second X-Position", world.getDynamicProperty("mtrs" + station + "_x2").toString());
	form.textField("Z2", "Second Z-Position", world.getDynamicProperty("mtrs" + station + "_z2").toString());
	form.submitButton("Save");
    } else {
	form.title("Create Station");
	form.textField("Station Name", "Station Name");
	form.dropdown("Station Color", colorNames);
	form.textField("X1", "First X-Position");
	form.textField("Z1", "First Z-Position");
	form.textField("X2", "Second X-Position");
	form.textField("Z2", "Second Z-Position");
	form.submitButton("Create");
    }
    form.show(player).then(r => {
	var stationsJSON;
	if (typeof world.getDynamicProperty("mtr_stations") === "string") {
	    stationsJSON = JSON.parse(world.getDynamicProperty("mtr_stations"));
	} else {
	    stationsJSON = [];
	}
	if (r.formValues[0]) {
	if (station) {
	    world.setDynamicProperty("mtrs" + station + "_name", r.formValues[0]);
	    world.setDynamicProperty("mtrs" + station + "_color", r.formValues[1]);
	    world.setDynamicProperty("mtrs" + station + "_zone", Number(r.formValues[2]));
	    world.setDynamicProperty("mtrs" + station + "_x1", Number(r.formValues[3]));
	    world.setDynamicProperty("mtrs" + station + "_z1", Number(r.formValues[4]));
	    world.setDynamicProperty("mtrs" + station + "_x2", Number(r.formValues[5]));
	    world.setDynamicProperty("mtrs" + station + "_z2", Number(r.formValues[6]));
	} else {
	    let hexString = generateHexString(6);
	    world.setDynamicProperty("mtrs" + hexString + "_name", r.formValues[0]);
	    world.setDynamicProperty("mtrs" + hexString + "_color", r.formValues[1]);
	    world.setDynamicProperty("mtrs" + hexString + "_zone", Number(r.formValues[2]));
	    world.setDynamicProperty("mtrs" + hexString + "_x1", Number(r.formValues[3]));
	    world.setDynamicProperty("mtrs" + hexString + "_z1", Number(r.formValues[4]));
	    world.setDynamicProperty("mtrs" + hexString + "_x2", Number(r.formValues[5]));
	    world.setDynamicProperty("mtrs" + hexString + "_z2", Number(r.formValues[6]));
	    stationsJSON.push(hexString);
	    world.setDynamicProperty("mtr_stations", JSON.stringify(stationsJSON));
	}
	}

	stationsUI(player, item);
    });
}

export function editDepot(player, item, depot){
    let form = new ModalFormData();
    if (depot) {
	form.title("Edit Depot");
	form.textField("Depot Name", "Depot Name", world.getDynamicProperty("mtrd" + depot + "_name"));
	form.dropdown("Depot Color", colorNames, world.getDynamicProperty("mtrd" + depot + "_color"));
	form.slider("Trains per Hour", 0, 2, 0.25, world.getDynamicProperty("mtrd" + depot + "_tph"));
	form.toggle("Repeat Instructions Forever", world.getDynamicProperty("mtrd" + depot + "_repeat"));
	form.textField("X1", "First X-Position", world.getDynamicProperty("mtrd" + depot + "_x1").toString());
	form.textField("Z1", "First Z-Position", world.getDynamicProperty("mtrd" + depot + "_z1").toString());
	form.textField("X2", "Second X-Position", world.getDynamicProperty("mtrd" + depot + "_x2").toString());
	form.textField("Z2", "Second Z-Position", world.getDynamicProperty("mtrd" + depot + "_z2").toString());
	form.submitButton("Save");
    } else {
	form.title("Create Depot");
	form.textField("Depot Name", "Depot Name");
	form.dropdown("Depot Color", colorNames);
	form.slider("Trains per Hour", 0, 2, 0.25);
	form.toggle("Repeat Instructions Forever");
	form.textField("X1", "First X-Position");
	form.textField("Z1", "First Z-Position");
	form.textField("X2", "Second X-Position");
	form.textField("Z2", "Second Z-Position");
	form.submitButton("Create");
    }
    form.show(player).then(r => {
	var depotsJSON;
	if (typeof world.getDynamicProperty("mtr_depots") === "string") {
	    depotsJSON = JSON.parse(world.getDynamicProperty("mtr_depots"));
	} else {
	    depotsJSON = [];
	}
	if (r.formValues[0]) {
	if (depot) {
	    world.setDynamicProperty("mtrd" + depot + "_name", r.formValues[0]);
	    world.setDynamicProperty("mtrd" + depot + "_color", r.formValues[1]);
	    world.setDynamicProperty("mtrd" + depot + "_tph", r.formValues[2]);
	    world.setDynamicProperty("mtrd" + depot + "_repeat", r.formValues[3]);
	    world.setDynamicProperty("mtrd" + depot + "_x1", Number(r.formValues[4]));
	    world.setDynamicProperty("mtrd" + depot + "_z1", Number(r.formValues[5]));
	    world.setDynamicProperty("mtrd" + depot + "_x2", Number(r.formValues[6]));
	    world.setDynamicProperty("mtrd" + depot + "_z2", Number(r.formValues[7]));
	} else {
	    let hexString = generateHexString(6);
	    world.setDynamicProperty("mtrd" + hexString + "_name", r.formValues[0]);
	    world.setDynamicProperty("mtrd" + hexString + "_color", r.formValues[1]);
	    world.setDynamicProperty("mtrd" + hexString + "_tph", r.formValues[2]);
	    world.setDynamicProperty("mtrd" + hexString + "_repeat", r.formValues[3]);
	    world.setDynamicProperty("mtrd" + hexString + "_x1", Number(r.formValues[4]));
	    world.setDynamicProperty("mtrd" + hexString + "_z1", Number(r.formValues[5]));
	    world.setDynamicProperty("mtrd" + hexString + "_x2", Number(r.formValues[6]));
	    world.setDynamicProperty("mtrd" + hexString + "_z2", Number(r.formValues[7]));
	    depotsJSON.push(hexString);
	    world.setDynamicProperty("mtr_depots", JSON.stringify(depotsJSON));
	}
	}

	depotsUI(player, item);
    });
}