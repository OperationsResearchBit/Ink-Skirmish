// Loads the manifest made by InkUnityExport.download() and places the map spots and units.
using System;
using System.Collections.Generic;
using UnityEngine;

[Serializable] public class SkirmishNodeData { public string id, label; public float xNorm, yNorm; }
[Serializable] public class SkirmishUnitData { public string id, title, colorHex; public int unlockXp; }
[Serializable] public class SkirmishManifest {
    public string schemaVersion;
    public List<SkirmishNodeData> nodes;
    public List<SkirmishUnitData> units;
}

public class InkSkirmishImporter : MonoBehaviour {
    public TextAsset manifestJson;
    public GameObject nodePrefab;
    public GameObject unitMedallionPrefab;
    public Vector2 boardSize = new Vector2(9f, 6.8f);
    public int unitsPerRow = 8;
    public float unitSpacing = 1.1f;

    void Start() {
        if (manifestJson == null) return;
        var data = JsonUtility.FromJson<SkirmishManifest>(manifestJson.text);

        if (nodePrefab != null && data.nodes != null) {
            foreach (var node in data.nodes) {
                var pos = new Vector3((node.xNorm - 0.5f) * boardSize.x, 0.05f, (0.5f - node.yNorm) * boardSize.y);
                Instantiate(nodePrefab, pos, Quaternion.identity, transform).name = node.label;
            }
        }

        if (unitMedallionPrefab != null && data.units != null) {
            int perRow = Mathf.Max(1, unitsPerRow);
            for (int i = 0; i < data.units.Count; i++) {
                var unit = data.units[i];
                var pos = new Vector3(
                    (i % perRow - (perRow - 1) / 2f) * unitSpacing,
                    0.05f,
                    -boardSize.y / 2f - 1f - (i / perRow) * unitSpacing);
                var go = Instantiate(unitMedallionPrefab, pos, Quaternion.identity, transform);
                go.name = unit.title;
                var view = go.GetComponentInChildren<Renderer>();
                if (view != null && ColorUtility.TryParseHtmlString(unit.colorHex, out Color ink))
                    view.material.color = ink;
            }
        }
    }
}
