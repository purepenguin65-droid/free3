const ROUTE_META = {
  제주: {
    areaOrder: { east: 0, west: 1, central: 2, default: 3 },
    places: {
      성산일출봉: { address: "제주특별자치도 서귀포시 성산읍 성산리 1", area: "east", startHour: 5 },
      우도: { address: "제주특별자치도 제주시 우도면 연평리 633-1 (성산포항)", area: "east" },
      한라산: { address: "제주특별자치도 제주시 1100로 2070-61 (어리목)", area: "central", durationMin: 360 },
      협재해수욕장: { address: "제주특별자치도 제주시 한림읍 협재리 2497-1", area: "west" },
      카멜리아힐: { address: "제주특별자치도 서귀포시 안덕면 보덕동 1663", area: "west" },
      섭지코지: { address: "제주특별자치도 서귀포시 성산읍 섭지코지로 107-1", area: "east" },
      천지연폭포: { address: "제주특별자치도 서귀포시 서홍동 748-9", area: "west" },
      월정리해변: { address: "제주특별자치도 제주시 구좌읍 월정리 974-1", area: "east" },
      명진전복: { address: "제주특별자치도 서귀포시 성산읍 섭지코지로 116" },
      해녀의집: { address: "제주특별자치도 서귀포시 성산읍 성산리 262" },
      "성산포 해녀식당": { address: "제주특별자치도 서귀포시 성산읍 성산포항길 24" },
      "1100고지 휴게소": { address: "제주특별자치도 서귀포시 1100로 1526" },
      "협재 해산물": { address: "제주특별자치도 제주시 한림읍 협재8길 15" },
      "애월 카페거리": { address: "제주특별자치도 제주시 애월읍 애월해안로 11-1" },
      "우도 땅콩아이스크림": { address: "제주특별자치도 제주시 우도면 연평리 752" },
    },
  },
};

function getPlaceMeta(regionKey, name) {
  return ROUTE_META[regionKey]?.places[name] || {};
}

function getAreaOrder(regionKey, area) {
  const order = ROUTE_META[regionKey]?.areaOrder;
  if (!order) return 0;
  return order[area || "default"] ?? order.default ?? 99;
}

function parseDurationMin(duration) {
  if (!duration || duration === "—") return 60;
  if (duration.includes("반나절")) return 240;
  if (duration.includes("1일")) return 480;
  const match = duration.match(/(\d+)\s*~\s*(\d+)/);
  if (match) return ((Number(match[1]) + Number(match[2])) / 2) * 60;
  const single = duration.match(/(\d+)/);
  if (single) return Number(single[1]) * 60;
  return 90;
}

function formatTime(totalMin) {
  const h = Math.floor(totalMin / 60) % 24;
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function buildRouteFromSelection(regionKey, selectedPlaces, selectedRestaurantKeys) {
  const region = REGIONS[regionKey];
  if (!region) return null;

  const places = [...selectedPlaces]
    .map((key) => ({ key, place: getPlaceByKey(region, key) }))
    .filter((p) => p.place)
    .sort(
      (a, b) =>
        getPlaceSortOrder(regionKey, a.place, a.key) - getPlaceSortOrder(regionKey, b.place, b.key)
    );

  if (places.length === 0) return null;

  const rawSteps = [];

  for (const { key, place } of places) {
    const meta = getPlaceMeta(regionKey, place.name);
    const isExtra = key.startsWith("e-");
    rawSteps.push({
      type: isExtra ? "extra" : "attraction",
      place: place.name,
      address: meta.address || place.address || "",
      note: place.description.slice(0, 50) + (place.description.length > 50 ? "…" : ""),
      duration: place.duration,
      durationMin: meta.durationMin || parseDurationMin(place.duration),
      startHour: meta.startHour,
    });

    const restKeys = [...selectedRestaurantKeys].filter((k) => k.startsWith(`${key}-`));
    for (const rk of restKeys) {
      const idx = Number(rk.slice(key.length + 1));
      const r = place.restaurants[idx];
      if (!r) continue;
      const rMeta = getPlaceMeta(regionKey, r.name);
      rawSteps.push({
        type: "restaurant",
        place: r.name,
        address: rMeta.address || r.address || r.distance,
        note: `${r.cuisine} · ${r.specialty}`,
        duration: "1시간",
        durationMin: 60,
      });
    }
  }

  const days = [];
  let daySteps = [];
  let dayMinutes = 0;
  let dayIndex = 1;
  const maxDayMin = 540;
  let clockMin = rawSteps[0]?.startHour != null ? rawSteps[0].startHour * 60 : 9 * 60;

  for (const step of rawSteps) {
    if (daySteps.length > 0 && dayMinutes + step.durationMin > maxDayMin) {
      days.push({ day: dayIndex, label: `${dayIndex}일차`, steps: daySteps });
      dayIndex += 1;
      daySteps = [];
      dayMinutes = 0;
      clockMin = 9 * 60;
    }

    daySteps.push({
      time: formatTime(clockMin),
      place: step.place,
      address: step.address,
      note: step.note,
      duration: step.duration,
      type: step.type,
    });

    dayMinutes += step.durationMin;
    clockMin += step.durationMin + 30;
  }

  if (daySteps.length > 0) {
    days.push({
      day: dayIndex,
      label: days.length === 0 && dayIndex === 1 ? `추천 동선 · ${region.name}` : `${dayIndex}일차`,
      steps: daySteps,
    });
  }

  const mainCount = [...selectedPlaces].filter((k) => k.startsWith("a-")).length;
  const extraCount = [...selectedPlaces].filter((k) => k.startsWith("e-")).length;
  const summary = `명소 ${mainCount}곳 · 기타 ${extraCount}곳 · 맛집 ${selectedRestaurantKeys.size}곳 선택 기준 맞춤 동선`;

  return {
    title: `${region.name} 맞춤 여행 동선`,
    summary,
    days,
  };
}
