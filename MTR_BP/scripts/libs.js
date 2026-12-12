import { world, system } from "@minecraft/server";

export function generateHexString(length) {
  let result = '';
  while (result.length < length) {
    result += Math.random().toString(16).substring(2);
  }
  return result.substring(0, length);
}

export function isWithinArea(x, z, x1, z1, x2, z2) {
    let x3;
    let z3;
    let x4;
    let z4;

    if (x1 > x2) {
	x3 = x2;
	x4 = x1;
    } else {
	x3 = x1;
	x4 = x2;
    }

    if (z1 > z2) {
	z3 = z2;
	z4 = z1;
    } else {
	z3 = z1;
	z4 = z2;
    }

    if ((x3 <= x) && (x <= x4) && (z3 <= z) && (z <= z4)) {
	return true;
    } else {
	return false;
    }
}

export function getBoundaryID(x, z, type) {
    let stationsJSON;
    let stationID = false;
    let x1;
    let z1;
    let x2;
    let z2;
    let prefix;
    if (type == "depot") {
	stationsJSON = JSON.parse(world.getDynamicProperty("mtr_depots"));
	prefix = "mtrd";
    } else {
	stationsJSON = JSON.parse(world.getDynamicProperty("mtr_stations"));
	prefix = "mtrs";
    }

    for (let i = 0; i < stationsJSON.length; i++) {
	x1 = world.getDynamicProperty(prefix + stationsJSON[i] + "_x1");
	z1 = world.getDynamicProperty(prefix + stationsJSON[i] + "_z1");
	x2 = world.getDynamicProperty(prefix + stationsJSON[i] + "_x2");
	z2 = world.getDynamicProperty(prefix + stationsJSON[i] + "_z2");
	if (isWithinArea(x, z, x1, z1, x2, z2)) {
	    stationID = stationsJSON[i];
	    break;
	}
    }
    return stationID;
}

export function calculateFare(station1, station2) {
    if (station1) {
	let zone1 = world.getDynamicProperty("mtrs" + station1 + "_zone");
	let zone2 = world.getDynamicProperty("mtrs" + station2 + "_zone");
	return (Math.abs(zone1 - zone2) * 2) + 2;
    } else {
	return 500;
    }
}