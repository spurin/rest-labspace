#!/usr/bin/env bash
#
# Cross-compile (linux/amd64 + linux/arm64) the rest-labspace images and push
# them to Docker Hub under the spurin/ namespace. Assumes you're already
# logged in (docker login).
#
# Usage:
#   ./build-and-push.sh                # builds+pushes :latest
#   ./build-and-push.sh 0.2.0          # builds+pushes :0.2.0 + :latest
#
set -euo pipefail

VERSION="${1:-latest}"
NAMESPACE="spurin"
PLATFORMS="linux/amd64,linux/arm64"
BUILDER="rest-labspace-builder"

BACKEND_IMAGE="${NAMESPACE}/rest-labspace-backend"
FRONTEND_IMAGE="${NAMESPACE}/rest-labspace-frontend"

cd "$(dirname "$0")"

echo "==> Ensure buildx builder '${BUILDER}'"
if ! docker buildx inspect "${BUILDER}" >/dev/null 2>&1; then
  docker buildx create --name "${BUILDER}" --driver docker-container --bootstrap >/dev/null
fi
docker buildx use "${BUILDER}"

backend_tags=( --tag "${BACKEND_IMAGE}:${VERSION}" )
frontend_tags=( --tag "${FRONTEND_IMAGE}:${VERSION}" )
if [[ "${VERSION}" != "latest" ]]; then
  backend_tags+=( --tag "${BACKEND_IMAGE}:latest" )
  frontend_tags+=( --tag "${FRONTEND_IMAGE}:latest" )
fi

echo "==> Build + push backend (${PLATFORMS}) -> ${BACKEND_IMAGE}:${VERSION}"
docker buildx build \
  --platform "${PLATFORMS}" \
  "${backend_tags[@]}" \
  --push \
  ./backend

echo "==> Build + push frontend (${PLATFORMS}) -> ${FRONTEND_IMAGE}:${VERSION}"
docker buildx build \
  --platform "${PLATFORMS}" \
  --build-arg VITE_API_BASE=http://localhost:8000 \
  "${frontend_tags[@]}" \
  --push \
  ./frontend

cat <<EOF

Done.

Pushed:
  ${BACKEND_IMAGE}:${VERSION}
  ${FRONTEND_IMAGE}:${VERSION}

To publish the Labspace OCI artifact pointing at these images:
  docker compose publish ${NAMESPACE}/rest-labspace:${VERSION}

Consumer launches the lab with:
  docker compose -f oci://docker.io/${NAMESPACE}/rest-labspace:${VERSION} up
EOF
