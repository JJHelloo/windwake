using UnityEngine;

namespace WindWake.World.Ocean
{
    /// <summary>
    /// Lightweight buoyant floating sea marker / buoy that bobs and tilts along the live Gerstner surface,
    /// giving players immediate spatial velocity cues and slalom landmarks on open water.
    /// </summary>
    public sealed class OceanBuoy : MonoBehaviour
    {
        [SerializeField] private OceanWaveSampler oceanSampler;
        [SerializeField] private float heightOffset = 0.25f;
        [SerializeField] private float tiltStrength = 0.65f;

        private Vector3 _anchorXZ;

        public void Initialize(OceanWaveSampler sampler, float offset = 0.25f)
        {
            oceanSampler = sampler;
            heightOffset = offset;
            _anchorXZ = new Vector3(transform.position.x, 0f, transform.position.z);
        }

        private void Awake()
        {
            _anchorXZ = new Vector3(transform.position.x, 0f, transform.position.z);
        }

        private void Update()
        {
            if (oceanSampler == null) return;

            OceanSample sample = oceanSampler.Sample(_anchorXZ);
            transform.position = new Vector3(_anchorXZ.x, sample.Height + heightOffset, _anchorXZ.z);

            Vector3 targetUp = Vector3.Slerp(Vector3.up, sample.Normal, tiltStrength);
            transform.rotation = Quaternion.Slerp(
                transform.rotation,
                Quaternion.FromToRotation(Vector3.up, targetUp),
                Time.deltaTime * 6f);
        }
    }
}
